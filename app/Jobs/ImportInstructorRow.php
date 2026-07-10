<?php

namespace App\Jobs;

use App\Actions\CreateInstructor;
use App\Events\ImportProgressUpdated;
use App\Models\Instructor;
use Illuminate\Bus\Batchable;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Validation\ValidationException;
use Throwable;

class ImportInstructorRow implements ShouldQueue
{
    use Batchable, Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 3;
    public int $backoff = 5;

    private ?string $importId = null;
    private ?int $notifiableUserId = null;
    private ?int $totalRows = null;

    public function __construct(
        private readonly array $payload,
        private readonly int|string|null $rowNumber = null,
    ) {}

    public function withProgressMetadata(string $importId, int $notifiableUserId, int $totalRows): self
    {
        $this->importId = $importId;
        $this->notifiableUserId = $notifiableUserId;
        $this->totalRows = $totalRows;

        return $this;
    }

    public function handle(CreateInstructor $action): void
    {
        if ($this->batch()?->cancelled()) {
            return;
        }

        $rows = $this->rows();

        if ($rows === []) {
            return;
        }

        try {
            $instructorRows = $action->createMany(
                array_map(fn (array $row) => $row['payload'], $rows)
            );
        } catch (Throwable $exception) {
            $this->handleRowsIndividually($action, $rows);
            return;
        }

        foreach ($instructorRows as $instructor) {
            $this->broadcastProgress(true, $this->instructorRow($instructor));
        }
    }

    private function rows(): array
    {
        if ($this->rowNumber !== null || array_key_exists('user', $this->payload)) {
            return [[
                'payload' => $this->payload,
                'row' => $this->rowNumber,
            ]];
        }

        return collect($this->payload)
            ->map(fn (array $row) => [
                'payload' => $row['payload'] ?? $row,
                'row' => $row['row'] ?? null,
            ])
            ->values()
            ->all();
    }

    private function handleRowsIndividually(CreateInstructor $action, array $rows): void
    {
        foreach ($rows as $row) {
            try {
                $instructor = $action->create($row['payload']);
            } catch (Throwable $exception) {
                $this->recordFailure($exception, $row['row'] ?? null);
                $this->broadcastProgress(false);
                continue;
            }

            $this->broadcastProgress(true, $this->instructorRow($instructor));
        }
    }

    private function recordFailure(Throwable $exception, int|string|null $rowNumber = null): void
    {
        if (! $this->importId) {
            return;
        }

        $errors = ($exception instanceof ValidationException) 
            ? collect($exception->errors())->flatten()->unique()->all()
            : [$exception->getMessage()];

        $failure = [
            'row' => $rowNumber ?? $this->rowNumber,
            'items' => [
                [
                    'attribute' => null,
                    'errors' => $errors
                ]
            ],
            'errors' => $errors,
            'attributes' => [],
        ];

        Cache::lock("imports:{$this->importId}:failures:lock", 10)->block(5, function () use ($failure) {
            $cacheKey = "imports:{$this->importId}:failures";
            $failures = Cache::get($cacheKey, []);
            $failures[] = $failure;
            Cache::put($cacheKey, $failures, now()->addHours(2));
        });
    }

    private function broadcastProgress(bool $successful, ?array $instructor = null): void
    {
        if (! $this->importId || ! $this->notifiableUserId || ! $this->totalRows) {
            return;
        }

        Cache::lock("imports:{$this->importId}:progress:lock", 10)->block(5, function () use ($successful, $instructor) {
            $processed = (int) Cache::get("imports:{$this->importId}:processed", 0) + 1;
            Cache::put("imports:{$this->importId}:processed", $processed, now()->addHours(2));

            $imported = (int) Cache::get("imports:{$this->importId}:successful", 0);
            if ($successful) {
                $imported++;
                Cache::put("imports:{$this->importId}:successful", $imported, now()->addHours(2));
            }

            broadcast(new ImportProgressUpdated(
                $this->notifiableUserId,
                $this->importId,
                $processed,
                $imported,
                $this->totalRows,
                max($processed - $imported, 0),
                $instructor
            ));
        });
    }

    private function instructorRow(Instructor $instructor): ?array
    {
        return Instructor::query()
            ->with(['user:user_id,status', 'branch:branch_id,name', 'department:department_id,name'])
            ->where('instructor_id', $instructor->instructor_id)
            ->first()
            ?->toArray();
    }
}
