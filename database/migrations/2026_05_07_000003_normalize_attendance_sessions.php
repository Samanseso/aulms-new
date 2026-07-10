<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $this->ensureAttendancesTable();
        $this->ensureAttendanceRecordsShape();
        $this->moveLegacySessionDataToAttendances();
        $this->keepOnlyStudentExceptionRows();
        $this->dropLegacyAttendanceRecordColumns();
        $this->ensureAttendanceRecordIndexes();
    }

    public function down(): void
    {
        if (! Schema::hasTable('attendance_records')) {
            return;
        }

        $this->dropForeignsForColumns('attendance_records', ['attendance_id']);
        $this->dropIndexIfExists('attendance_records', 'attendance_records_attendance_student_unique');
        $this->dropIndexIfExists('attendance_records', 'attendance_records_attendance_id_index');

        if (Schema::hasColumn('attendance_records', 'attendance_id')) {
            Schema::table('attendance_records', function (Blueprint $table) {
                $table->dropColumn('attendance_id');
            });
        }
    }

    private function ensureAttendancesTable(): void
    {
        if (! Schema::hasTable('attendances')) {
            Schema::create('attendances', function (Blueprint $table) {
                $table->increments('attendance_id');
                $table->unsignedInteger('section_id');
                $table->unsignedInteger('subject_id')->nullable();
                $table->unsignedInteger('academic_term_id')->nullable();
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->string('term');
                $table->unsignedInteger('attendance_no');
                $table->string('title')->nullable();
                $table->dateTime('meeting_at')->index();
                $table->dateTime('meeting_ends_at')->nullable();
                $table->longText('notes')->nullable();
                $table->string('status', 50)->default('published');
                $table->timestamps();
                $table->softDeletes();

                $table->unique(['section_id', 'meeting_at'], 'attendances_section_meeting_unique');
                $table->index(['section_id', 'term']);
            });
        } else {
            Schema::table('attendances', function (Blueprint $table) {
                if (! Schema::hasColumn('attendances', 'subject_id')) {
                    $table->unsignedInteger('subject_id')->nullable()->after('section_id');
                }

                if (! Schema::hasColumn('attendances', 'academic_term_id')) {
                    $table->unsignedInteger('academic_term_id')->nullable()->after('subject_id');
                }

                if (! Schema::hasColumn('attendances', 'instructor_id')) {
                    $table->unsignedBigInteger('instructor_id')->nullable()->after('academic_term_id');
                }

                if (! Schema::hasColumn('attendances', 'term')) {
                    $table->string('term')->after('instructor_id');
                }

                if (! Schema::hasColumn('attendances', 'attendance_no')) {
                    $table->unsignedInteger('attendance_no')->after('term');
                }

                if (! Schema::hasColumn('attendances', 'title')) {
                    $table->string('title')->nullable()->after('attendance_no');
                }

                if (! Schema::hasColumn('attendances', 'meeting_at')) {
                    $table->dateTime('meeting_at')->nullable()->index()->after('title');
                }

                if (! Schema::hasColumn('attendances', 'meeting_ends_at')) {
                    $table->dateTime('meeting_ends_at')->nullable()->after('meeting_at');
                }

                if (! Schema::hasColumn('attendances', 'notes')) {
                    $table->longText('notes')->nullable()->after('meeting_ends_at');
                }

                if (! Schema::hasColumn('attendances', 'status')) {
                    $table->string('status', 50)->default('published')->after('notes');
                }

                if (! Schema::hasColumn('attendances', 'deleted_at')) {
                    $table->softDeletes();
                }
            });
        }

        $this->addForeignIfMissing('attendances', 'attendances_section_id_foreign', function (Blueprint $table) {
            $table->foreign('section_id', 'attendances_section_id_foreign')
                ->references('section_id')
                ->on('sections')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();
        });

        $this->addForeignIfMissing('attendances', 'attendances_subject_id_foreign', function (Blueprint $table) {
            $table->foreign('subject_id', 'attendances_subject_id_foreign')
                ->references('subject_id')
                ->on('subjects')
                ->cascadeOnUpdate()
                ->nullOnDelete();
        });

        if (Schema::hasTable('academic_terms')) {
            $this->addForeignIfMissing('attendances', 'attendances_academic_term_id_foreign', function (Blueprint $table) {
                $table->foreign('academic_term_id', 'attendances_academic_term_id_foreign')
                    ->references('academic_term_id')
                    ->on('academic_terms')
                    ->cascadeOnUpdate()
                    ->nullOnDelete();
            });
        }

        $this->addForeignIfMissing('attendances', 'attendances_instructor_id_foreign', function (Blueprint $table) {
            $table->foreign('instructor_id', 'attendances_instructor_id_foreign')
                ->references('instructor_id')
                ->on('instructors')
                ->cascadeOnUpdate()
                ->nullOnDelete();
        });
    }

    private function ensureAttendanceRecordsShape(): void
    {
        if (! Schema::hasTable('attendance_records')) {
            Schema::create('attendance_records', function (Blueprint $table) {
                $table->increments('attendance_record_id');
                $table->unsignedInteger('attendance_id')->nullable();
                $table->unsignedBigInteger('student_id');
                $table->string('status', 30);
                $table->text('remarks')->nullable();
                $table->dateTime('checked_at')->nullable();
                $table->timestamps();
                $table->softDeletes();
            });

            return;
        }

        Schema::table('attendance_records', function (Blueprint $table) {
            if (! Schema::hasColumn('attendance_records', 'attendance_id')) {
                $table->unsignedInteger('attendance_id')->nullable()->after('attendance_record_id');
            }

            if (! Schema::hasColumn('attendance_records', 'student_id')) {
                $table->unsignedBigInteger('student_id')->nullable()->after('attendance_id');
            }

            if (! Schema::hasColumn('attendance_records', 'status')) {
                $table->string('status', 30)->default('absent')->after('student_id');
            }

            if (! Schema::hasColumn('attendance_records', 'remarks')) {
                $table->text('remarks')->nullable()->after('status');
            }

            if (! Schema::hasColumn('attendance_records', 'checked_at')) {
                $table->dateTime('checked_at')->nullable()->after('remarks');
            }

            if (! Schema::hasColumn('attendance_records', 'deleted_at')) {
                $table->softDeletes();
            }
        });
    }

    private function moveLegacySessionDataToAttendances(): void
    {
        if (! Schema::hasTable('attendance_records') || ! Schema::hasColumn('attendance_records', 'section_id') || ! Schema::hasColumn('attendance_records', 'meeting_at')) {
            return;
        }

        DB::table('attendance_records')
            ->whereNotNull('meeting_at')
            ->orderBy('attendance_record_id')
            ->get()
            ->groupBy(fn ($record) => $record->section_id.'|'.$record->meeting_at)
            ->each(function (Collection $records) {
                $first = $records->first();
                $meetingAt = $first->meeting_at;
                $attendanceNo = $this->valueOrDefault($first, 'attendance_no', 1);
                $title = $this->valueOrDefault($first, 'title', null) ?: 'Attendance #'.$attendanceNo;
                $status = $records->contains(fn ($record) => $this->valueOrDefault($record, 'status') === 'no_classes')
                    ? 'no_classes'
                    : 'published';

                $attendance = DB::table('attendances')
                    ->where('section_id', $first->section_id)
                    ->where('meeting_at', $meetingAt)
                    ->first();

                $attributes = [
                    'section_id' => $first->section_id,
                    'subject_id' => $this->valueOrDefault($first, 'subject_id'),
                    'academic_term_id' => $this->valueOrDefault($first, 'academic_term_id'),
                    'instructor_id' => $this->valueOrDefault($first, 'instructor_id'),
                    'term' => $this->valueOrDefault($first, 'term', 'Preliminaries'),
                    'attendance_no' => $attendanceNo,
                    'title' => $title,
                    'meeting_at' => $meetingAt,
                    'meeting_ends_at' => $this->valueOrDefault($first, 'meeting_ends_at'),
                    'notes' => null,
                    'status' => $status,
                    'updated_at' => now(),
                ];

                $attendanceId = $attendance?->attendance_id;

                if ($attendanceId) {
                    DB::table('attendances')->where('attendance_id', $attendanceId)->update($attributes);
                } else {
                    $attendanceId = DB::table('attendances')->insertGetId([
                        ...$attributes,
                        'created_at' => $this->valueOrDefault($first, 'created_at', now()),
                    ]);
                }

                DB::table('attendance_records')
                    ->whereIn('attendance_record_id', $records->pluck('attendance_record_id'))
                    ->update(['attendance_id' => $attendanceId]);
            });
    }

    private function keepOnlyStudentExceptionRows(): void
    {
        if (! Schema::hasTable('attendance_records')) {
            return;
        }

        if (Schema::hasColumn('attendance_records', 'record_type')) {
            DB::table('attendance_records')
                ->where('record_type', '!=', 'student')
                ->delete();
        }

        DB::table('attendance_records')
            ->whereNull('student_id')
            ->delete();

        DB::table('attendance_records')
            ->whereNotIn('status', ['absent', 'late', 'excused'])
            ->delete();
    }

    private function dropLegacyAttendanceRecordColumns(): void
    {
        if (DB::getDriverName() === 'sqlite') {
            return;
        }

        $columns = array_values(array_filter([
            'section_id',
            'subject_id',
            'academic_term_id',
            'instructor_id',
            'record_key',
            'record_type',
            'term',
            'attendance_no',
            'title',
            'meeting_at',
            'meeting_ends_at',
            'no_class_reason',
            'no_class_flagged_at',
        ], fn ($column) => Schema::hasColumn('attendance_records', $column)));

        if ($columns === []) {
            return;
        }

        $this->dropForeignsForColumns('attendance_records', $columns);
        $this->dropIndexIfExists('attendance_records', 'attendance_records_meeting_key_unique');
        $this->dropIndexIfExists('attendance_records', 'attendance_records_section_id_term_index');

        foreach (array_chunk($columns, 4) as $chunk) {
            Schema::table('attendance_records', function (Blueprint $table) use ($chunk) {
                $table->dropColumn($chunk);
            });
        }
    }

    private function ensureAttendanceRecordIndexes(): void
    {
        $this->addForeignIfMissing('attendance_records', 'attendance_records_attendance_id_foreign', function (Blueprint $table) {
            $table->foreign('attendance_id', 'attendance_records_attendance_id_foreign')
                ->references('attendance_id')
                ->on('attendances')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();
        });

        $this->addForeignIfMissing('attendance_records', 'attendance_records_student_id_foreign', function (Blueprint $table) {
            $table->foreign('student_id', 'attendance_records_student_id_foreign')
                ->references('student_id')
                ->on('students')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();
        });

        if (! $this->indexExists('attendance_records', 'attendance_records_attendance_student_unique')) {
            Schema::table('attendance_records', function (Blueprint $table) {
                $table->unique(['attendance_id', 'student_id'], 'attendance_records_attendance_student_unique');
            });
        }

        if (! $this->indexExists('attendance_records', 'attendance_records_student_id_status_index')) {
            Schema::table('attendance_records', function (Blueprint $table) {
                $table->index(['student_id', 'status'], 'attendance_records_student_id_status_index');
            });
        }
    }

    private function valueOrDefault(object $record, string $column, mixed $default = null): mixed
    {
        return property_exists($record, $column) ? $record->{$column} : $default;
    }

    private function addForeignIfMissing(string $table, string $foreignKey, callable $callback): void
    {
        if (DB::getDriverName() === 'sqlite') {
            return;
        }

        if ($this->foreignKeyExists($table, $foreignKey)) {
            return;
        }

        Schema::table($table, $callback);
    }

    private function dropForeignsForColumns(string $table, array $columns): void
    {
        if (DB::getDriverName() === 'sqlite') {
            return;
        }

        $foreignKeys = DB::table('information_schema.KEY_COLUMN_USAGE')
            ->where('TABLE_SCHEMA', DB::getDatabaseName())
            ->where('TABLE_NAME', $table)
            ->whereNotNull('REFERENCED_TABLE_NAME')
            ->whereIn('COLUMN_NAME', $columns)
            ->pluck('CONSTRAINT_NAME')
            ->unique();

        foreach ($foreignKeys as $foreignKey) {
            Schema::table($table, function (Blueprint $schemaTable) use ($foreignKey) {
                $schemaTable->dropForeign($foreignKey);
            });
        }
    }

    private function dropIndexIfExists(string $table, string $index): void
    {
        if (! $this->indexExists($table, $index)) {
            return;
        }

        if (DB::getDriverName() === 'sqlite') {
            Schema::table($table, function (Blueprint $schemaTable) use ($index) {
                $schemaTable->dropIndex($index);
            });

            return;
        }

        DB::statement("ALTER TABLE `{$table}` DROP INDEX `{$index}`");
    }

    private function indexExists(string $table, string $index): bool
    {
        if (DB::getDriverName() === 'sqlite') {
            return collect(DB::select("PRAGMA index_list('{$table}')"))
                ->contains(fn ($record) => ($record->name ?? null) === $index);
        }

        return DB::table('information_schema.STATISTICS')
            ->where('TABLE_SCHEMA', DB::getDatabaseName())
            ->where('TABLE_NAME', $table)
            ->where('INDEX_NAME', $index)
            ->exists();
    }

    private function foreignKeyExists(string $table, string $foreignKey): bool
    {
        if (DB::getDriverName() === 'sqlite') {
            return false;
        }

        return DB::table('information_schema.TABLE_CONSTRAINTS')
            ->where('TABLE_SCHEMA', DB::getDatabaseName())
            ->where('TABLE_NAME', $table)
            ->where('CONSTRAINT_NAME', $foreignKey)
            ->where('CONSTRAINT_TYPE', 'FOREIGN KEY')
            ->exists();
    }
};
