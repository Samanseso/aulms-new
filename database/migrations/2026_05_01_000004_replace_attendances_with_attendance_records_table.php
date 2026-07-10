<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('attendance_records') && ! Schema::hasColumn('attendance_records', 'record_key')) {
            $this->archiveLegacyAttendanceRecordsTable();
        }

        if (! Schema::hasTable('attendance_records')) {
            Schema::create('attendance_records', function (Blueprint $table) {
                $table->increments('attendance_record_id');
                $table->unsignedInteger('section_id');
                $table->unsignedInteger('subject_id')->nullable();
                $table->unsignedInteger('academic_term_id')->nullable();
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->unsignedBigInteger('student_id')->nullable();
                $table->string('record_key', 80);
                $table->string('record_type', 20);
                $table->string('term');
                $table->unsignedInteger('attendance_no');
                $table->string('title');
                $table->dateTime('meeting_at')->index();
                $table->dateTime('meeting_ends_at')->nullable();
                $table->string('status', 30);
                $table->text('remarks')->nullable();
                $table->text('no_class_reason')->nullable();
                $table->dateTime('checked_at')->nullable();
                $table->dateTime('no_class_flagged_at')->nullable();
                $table->timestamps();

                $table->unique(['section_id', 'meeting_at', 'record_key'], 'attendance_records_meeting_key_unique');
                $table->index(['section_id', 'term']);
                $table->index(['student_id', 'status']);
                if (Schema::hasTable('sections')) {
                    $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnUpdate()->cascadeOnDelete();
                }

                if (Schema::hasTable('subjects')) {
                    $table->foreign('subject_id')->references('subject_id')->on('subjects')->cascadeOnUpdate()->nullOnDelete();
                }

                if (Schema::hasTable('academic_terms')) {
                    $table->foreign('academic_term_id')->references('academic_term_id')->on('academic_terms')->cascadeOnUpdate()->nullOnDelete();
                }

                if (Schema::hasTable('instructors')) {
                    $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->cascadeOnUpdate()->nullOnDelete();
                }

                if (Schema::hasTable('students')) {
                    $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
                }
            });
        }

        $this->copyNoClassRows();
        $this->copyStudentRows();

        Schema::dropIfExists('attendance_student_records');
        Schema::dropIfExists('attendances');
    }

    public function down(): void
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
                $table->string('title');
                $table->dateTime('meeting_at')->nullable()->index();
                $table->dateTime('meeting_ends_at')->nullable();
                $table->longText('notes')->nullable();
                $table->string('status', 50)->default('published');
                $table->string('class_status', 50)->default('scheduled');
                $table->text('no_class_reason')->nullable();
                $table->dateTime('no_class_flagged_at')->nullable();
                $table->timestamps();

                $table->index(['section_id', 'term']);
                if (Schema::hasTable('sections')) {
                    $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnUpdate()->cascadeOnDelete();
                }

                if (Schema::hasTable('subjects')) {
                    $table->foreign('subject_id')->references('subject_id')->on('subjects')->cascadeOnUpdate()->nullOnDelete();
                }

                if (Schema::hasTable('academic_terms')) {
                    $table->foreign('academic_term_id')->references('academic_term_id')->on('academic_terms')->cascadeOnUpdate()->nullOnDelete();
                }

                if (Schema::hasTable('instructors')) {
                    $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->cascadeOnUpdate()->nullOnDelete();
                }
            });
        }

        if (! Schema::hasTable('attendance_student_records')) {
            Schema::create('attendance_student_records', function (Blueprint $table) {
                $table->increments('attendance_student_record_id');
                $table->unsignedInteger('attendance_id');
                $table->unsignedBigInteger('student_id');
                $table->string('status', 30)->default('absent');
                $table->text('remarks')->nullable();
                $table->dateTime('checked_at')->nullable();
                $table->timestamps();

                $table->unique(['attendance_id', 'student_id'], 'attendance_student_unique');
                $table->index(['student_id', 'status']);
                $table->foreign('attendance_id')->references('attendance_id')->on('attendances')->cascadeOnUpdate()->cascadeOnDelete();

                if (Schema::hasTable('students')) {
                    $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
                }
            });
        }

        $this->restoreAttendanceRows();

        Schema::dropIfExists('attendance_records');
    }

    private function archiveLegacyAttendanceRecordsTable(): void
    {
        if (DB::getDriverName() === 'sqlite') {
            Schema::rename('attendance_records', 'attendance_records_legacy');

            return;
        }

        $foreignKeys = DB::table('information_schema.KEY_COLUMN_USAGE')
            ->where('TABLE_SCHEMA', DB::getDatabaseName())
            ->where('TABLE_NAME', 'attendance_records')
            ->whereNotNull('REFERENCED_TABLE_NAME')
            ->pluck('CONSTRAINT_NAME')
            ->unique();

        foreach ($foreignKeys as $foreignKey) {
            Schema::table('attendance_records', function (Blueprint $table) use ($foreignKey) {
                $table->dropForeign($foreignKey);
            });
        }

        $legacyTable = 'attendance_records_legacy';
        $suffix = 1;

        while (Schema::hasTable($legacyTable)) {
            $legacyTable = 'attendance_records_legacy_'.$suffix;
            $suffix++;
        }

        Schema::rename('attendance_records', $legacyTable);
    }

    private function copyNoClassRows(): void
    {
        if (! Schema::hasTable('attendances')) {
            return;
        }

        DB::table('attendances')
            ->where('class_status', 'no_classes')
            ->whereNotNull('meeting_at')
            ->orderBy('attendance_id')
            ->chunk(500, function ($attendances) {
                $records = $attendances->map(fn ($attendance) => [
                    'section_id' => $attendance->section_id,
                    'subject_id' => $attendance->subject_id ?? null,
                    'academic_term_id' => $attendance->academic_term_id ?? null,
                    'instructor_id' => $attendance->instructor_id ?? null,
                    'student_id' => null,
                    'record_key' => 'class',
                    'record_type' => 'class',
                    'term' => $attendance->term,
                    'attendance_no' => $attendance->attendance_no,
                    'title' => $attendance->title,
                    'meeting_at' => $attendance->meeting_at,
                    'meeting_ends_at' => $attendance->meeting_ends_at ?? null,
                    'status' => 'no_classes',
                    'remarks' => null,
                    'no_class_reason' => $attendance->no_class_reason ?? null,
                    'checked_at' => null,
                    'no_class_flagged_at' => $attendance->no_class_flagged_at ?? null,
                    'created_at' => $attendance->created_at ?? now(),
                    'updated_at' => $attendance->updated_at ?? now(),
                ])->all();

                if ($records !== []) {
                    DB::table('attendance_records')->upsert(
                        $records,
                        ['section_id', 'meeting_at', 'record_key'],
                        ['subject_id', 'academic_term_id', 'instructor_id', 'term', 'attendance_no', 'title', 'meeting_ends_at', 'status', 'no_class_reason', 'no_class_flagged_at', 'updated_at']
                    );
                }
            });
    }

    private function copyStudentRows(): void
    {
        if (! Schema::hasTable('attendances') || ! Schema::hasTable('attendance_student_records')) {
            return;
        }

        DB::table('attendance_student_records')
            ->join('attendances', 'attendances.attendance_id', '=', 'attendance_student_records.attendance_id')
            ->whereNotNull('attendances.meeting_at')
            ->select([
                'attendance_student_records.*',
                'attendances.section_id',
                'attendances.subject_id',
                'attendances.academic_term_id',
                'attendances.instructor_id',
                'attendances.term',
                'attendances.attendance_no',
                'attendances.title',
                'attendances.meeting_at',
                'attendances.meeting_ends_at',
            ])
            ->orderBy('attendance_student_records.attendance_student_record_id')
            ->chunk(500, function ($studentRecords) {
                $records = $studentRecords->map(fn ($record) => [
                    'section_id' => $record->section_id,
                    'subject_id' => $record->subject_id ?? null,
                    'academic_term_id' => $record->academic_term_id ?? null,
                    'instructor_id' => $record->instructor_id ?? null,
                    'student_id' => $record->student_id,
                    'record_key' => 'student:'.$record->student_id,
                    'record_type' => 'student',
                    'term' => $record->term,
                    'attendance_no' => $record->attendance_no,
                    'title' => $record->title,
                    'meeting_at' => $record->meeting_at,
                    'meeting_ends_at' => $record->meeting_ends_at ?? null,
                    'status' => $record->status,
                    'remarks' => $record->remarks ?? null,
                    'no_class_reason' => null,
                    'checked_at' => $record->checked_at ?? null,
                    'no_class_flagged_at' => null,
                    'created_at' => $record->created_at ?? now(),
                    'updated_at' => $record->updated_at ?? now(),
                ])->all();

                if ($records !== []) {
                    DB::table('attendance_records')->upsert(
                        $records,
                        ['section_id', 'meeting_at', 'record_key'],
                        ['subject_id', 'academic_term_id', 'instructor_id', 'term', 'attendance_no', 'title', 'meeting_ends_at', 'status', 'remarks', 'checked_at', 'updated_at']
                    );
                }
            });
    }

    private function restoreAttendanceRows(): void
    {
        if (! Schema::hasTable('attendance_records')) {
            return;
        }

        $meetingRows = DB::table('attendance_records')
            ->select([
                'section_id',
                'subject_id',
                'academic_term_id',
                'instructor_id',
                'term',
                'attendance_no',
                'title',
                'meeting_at',
                'meeting_ends_at',
            ])
            ->groupBy('section_id', 'subject_id', 'academic_term_id', 'instructor_id', 'term', 'attendance_no', 'title', 'meeting_at', 'meeting_ends_at')
            ->get();

        foreach ($meetingRows as $meeting) {
            $classRecord = DB::table('attendance_records')
                ->where('section_id', $meeting->section_id)
                ->where('meeting_at', $meeting->meeting_at)
                ->where('record_key', 'class')
                ->first();

            $attendanceId = DB::table('attendances')->insertGetId([
                'section_id' => $meeting->section_id,
                'subject_id' => $meeting->subject_id,
                'academic_term_id' => $meeting->academic_term_id,
                'instructor_id' => $meeting->instructor_id,
                'term' => $meeting->term,
                'attendance_no' => $meeting->attendance_no,
                'title' => $meeting->title,
                'meeting_at' => $meeting->meeting_at,
                'meeting_ends_at' => $meeting->meeting_ends_at,
                'notes' => null,
                'status' => 'published',
                'class_status' => $classRecord?->status === 'no_classes' ? 'no_classes' : 'scheduled',
                'no_class_reason' => $classRecord?->no_class_reason,
                'no_class_flagged_at' => $classRecord?->no_class_flagged_at,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            $studentRecords = DB::table('attendance_records')
                ->where('section_id', $meeting->section_id)
                ->where('meeting_at', $meeting->meeting_at)
                ->where('record_type', 'student')
                ->whereNotNull('student_id')
                ->get();

            foreach ($studentRecords as $record) {
                DB::table('attendance_student_records')->updateOrInsert(
                    [
                        'attendance_id' => $attendanceId,
                        'student_id' => $record->student_id,
                    ],
                    [
                        'status' => $record->status,
                        'remarks' => $record->remarks,
                        'checked_at' => $record->checked_at,
                        'created_at' => $record->created_at ?? now(),
                        'updated_at' => $record->updated_at ?? now(),
                    ]
                );
            }
        }
    }
};
