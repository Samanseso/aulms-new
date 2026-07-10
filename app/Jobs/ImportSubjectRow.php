<?php

namespace App\Jobs;

use App\Actions\CreateSubject;
use App\Events\ImportProgressUpdated;
use App\Models\Subject;
use Illuminate\Bus\Batchable;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Validation\ValidationException;
use Throwable;

class ImportSubjectRow implements ShouldQueue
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

    public function handle(CreateSubject $action): void
    {
        if ($this->batch()?->cancelled()) {
            return;
        }

        $rows = $this->rows();

        if ($rows === []) {
            return;
        }

        try {
            $subjectRows = $action->createMany(
                array_map(fn (array $row) => $row['payload'], $rows)
            );
        } catch (Throwable $exception) {
            $this->handleRowsIndividually($action, $rows);
            return;
        }

        foreach ($subjectRows as $subject) {
            $this->broadcastProgress(true, $this->subjectRow($subject));
        }
    }

    private function rows(): array
    {
        if ($this->rowNumber !== null || array_key_exists('subject', $this->payload)) {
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

    private function handleRowsIndividually(CreateSubject $action, array $rows): void
    {
        foreach ($rows as $row) {
            try {
                $subject = $action->create($row['payload']);
            } catch (Throwable $exception) {
                $this->recordFailure($exception, $row['row'] ?? null);
                $this->broadcastProgress(false);
                continue;
            }

            $this->broadcastProgress(true, $this->subjectRow($subject));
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

    private function broadcastProgress(bool $successful, ?array $subject = null): void
    {
        if (! $this->importId || ! $this->notifiableUserId || ! $this->totalRows) {
            return;
        }

        Cache::lock("imports:{$this->importId}:progress:lock", 10)->block(5, function () use ($successful, $subject) {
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
                $subject
            ));
        });
    }

    private function subjectRow(Subject $subject): ?array
    {
        return Subject::query()
            ->with(['course.branch', 'course.department'])
            ->where('subject_id', $subject->subject_id)
            ->first()
            ?->toArray();
    }
}
