<?php

namespace App\Http\Controllers\Concerns;

use App\Models\User;
use App\Notifications\ImportReportNotification;
use Illuminate\Bus\Batch as QueueBatch;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Bus;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Facades\Excel;
use Maatwebsite\Excel\Validators\Failure;

trait HandlesImports
{
    protected function runImport(
        Request $request,
        object  $import,
        array   $dbMap,
        string  $batchName,
        string  $notificationUrl,
        string  $redirectRoute
    ): RedirectResponse {
        $request->validate([
            'file' => ['required', 'file', 'mimes:xlsx,xls,csv,txt', 'max:10240'],
        ]);

        Excel::import($import, $request->file('file'));

        $failuresByRow = $this->normalizeFailures(
            $import->failures(),
            $dbMap
        );

        $failedRowCount = count($failuresByRow);
        $succeeded      = $import->getSuccessCount();
        $title          = ucwords($batchName) . ' Completed';

        $report = [
            'total'     => $succeeded + $failedRowCount,
            'succeeded' => $succeeded,
            'failed'    => $failedRowCount,
            'failures'  => $failuresByRow,
            'user_id'   => (int) $request->user()->user_id,
            'url'       => $notificationUrl,
            'title'     => $title,
        ];

        $jobs = $import->jobs();

        if (count($jobs) === 0) {
            $request->user()->notify(new ImportReportNotification($report));
            return redirect()->route($redirectRoute);
        }

        $importId         = (string) Str::uuid();
        $notifiableUserId = (int) $request->user()->user_id;
        $totalRows        = max($report['total'], count($jobs));

        $this->initImportCache($importId, $notifiableUserId, $totalRows, $failedRowCount);

        $preparedJobs = array_map(
            fn($job) => $job->withProgressMetadata($importId, $notifiableUserId, $totalRows),
            $jobs
        );

        DB::reconnect();

        $batch = $this->dispatchBatch($preparedJobs, $importId, $notifiableUserId, $report, $totalRows, $batchName);

        Cache::put("imports:{$importId}:batch", $batch->id, now()->addHours(2));

        return redirect()
            ->route($redirectRoute)
            ->with('import_progress', [
                'import_id'  => $importId,
                'processed'  => 0,
                'imported'   => 0,
                'successful' => 0,
                'failed'     => 0,
                'total'      => $totalRows,
                'timestamp'  => now()->toDateTimeString(),
            ]);
    }
    protected function normalizeFailures(Collection $rawFailures, array $importToDb): array
    {
        return $rawFailures
            ->map(
                fn($f) => $f instanceof Failure
                    ? ['row' => $f->row(), 'attribute' => $f->attribute(), 'errors' => $f->errors()]
                    : (array) $f
            )
            ->groupBy('row')
            ->map(function (Collection $items, $row) use ($importToDb) {
                $issues = $items
                    ->groupBy(fn($item) => $importToDb[$item['attribute'] ?? ''] ?? $item['attribute'] ?? 'row')
                    ->map(fn(Collection $group, string $attribute) => [
                        'attribute' => $attribute,
                        'errors'    => $group->pluck('errors')->flatten()->unique()->values()->all(),
                    ])
                    ->values();

                return [
                    'row'        => $row,
                    'items'      => $issues->all(),
                    'errors'     => $issues->pluck('errors')->flatten()->unique()->values()->all(),
                    'attributes' => $issues->pluck('attribute')->filter()->unique()->values()->all(),
                ];
            })
            ->values()
            ->all();
    }

    protected function initImportCache(string $importId, int $userId, int $totalRows, int $initialProcessed = 0): void
    {
        $ttl = now()->addHours(2);

        Cache::setMultiple([
            "imports:{$importId}:processed"  => $initialProcessed,
            "imports:{$importId}:successful" => 0,
            "imports:{$importId}:failures"   => [],
            "imports:{$importId}:total"      => $totalRows,
            "imports:{$importId}:user"       => $userId,
        ], $ttl);

        Cache::forget("imports:{$importId}:completed");
    }

    protected function dispatchBatch(
        array  $jobs,
        string $importId,
        int    $notifiableUserId,
        array  $report,
        int    $totalRows,
        string $batchName = 'Data import'
    ): QueueBatch {
        $pending = Bus::batch([])
            ->name($batchName)
            ->allowFailures()
            ->finally(function (QueueBatch $batch) use ($importId, $notifiableUserId, $report) {
                $user = User::find($notifiableUserId);
                if (! $user) {
                    return;
                }

                $rowFailures    = Cache::get("imports:{$importId}:failures", []);
                $mergedFailures = collect($report['failures'] ?? [])
                    ->concat($rowFailures)
                    ->unique(fn(array $f) => $f['row'] ?? spl_object_id((object) $f))
                    ->values()
                    ->all();

                $total = (int) ($report['total'] ?? 0);
                $succeeded = (int) Cache::get("imports:{$importId}:successful", 0);
                $failed = max($total - $succeeded, count($mergedFailures) + (int) $batch->failedJobs);

                $completedReport = [
                    'import_id' => $importId,
                    'user_id'   => $notifiableUserId,
                    'total'     => $total,
                    'succeeded' => $succeeded,
                    'failed'    => $failed,
                    'failures'  => $mergedFailures,
                    'url'       => $report['url'] ?? null,
                    'title'     => $report['title'] ?? 'Import completed',
                ];

                $user->notify(new ImportReportNotification($completedReport));

                $ttl = now()->addMinutes(30);
                Cache::setMultiple([
                    "imports:{$importId}:processed"  => $total,
                    "imports:{$importId}:successful" => $succeeded,
                    "imports:{$importId}:failures"   => $mergedFailures,
                    "imports:{$importId}:total"      => $total,
                    "imports:{$importId}:user"       => $notifiableUserId,
                    "imports:{$importId}:batch"      => $batch->id,
                    "imports:{$importId}:completed"  => true,
                ], $ttl);
            });

        foreach (array_chunk($jobs, 200) as $chunk) {
            $pending->add($chunk);
        }

        return $pending->dispatch();
    }

    public function importProgress(Request $request, string $importId)
    {
        $ownerId = Cache::get("imports:{$importId}:user");

        if ((int) $ownerId !== (int) $request->user()->user_id) {
            abort(404);
        }

        $processed = (int) Cache::get("imports:{$importId}:processed", 0);
        $successful = (int) Cache::get("imports:{$importId}:successful", 0);
        $total = (int) Cache::get("imports:{$importId}:total", 0);
        $batchId = Cache::get("imports:{$importId}:batch");
        $batch = is_string($batchId) ? Bus::findBatch($batchId) : null;

        if ($batch) {
            $batchProcessed = max($batch->processedJobs(), 0);

            if ($batchProcessed > $processed) {
                $processed = $batchProcessed;
            }

            if ($total <= 0) {
                $total = $batch->totalJobs;
            }
        }

        return response()->json([
            'import_id'  => $importId,
            'processed'  => $processed,
            'imported'   => $successful,
            'successful' => $successful,
            'failed'     => max($processed - $successful, 0),
            'total'      => $total,
            'completed'  => (bool) Cache::get("imports:{$importId}:completed", false),
            'timestamp'  => now()->toDateTimeString(),
        ]);
    }
}
