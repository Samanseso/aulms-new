<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('attendance_records')) {
            return;
        }

        DB::table('attendance_records')
            ->whereNull('attendance_id')
            ->orWhereNull('student_id')
            ->delete();

        $this->dropForeignsForColumns('attendance_records', ['attendance_id', 'student_id']);

        if (! $this->isSqlite() && Schema::hasColumn('attendance_records', 'attendance_id')) {
            DB::statement('ALTER TABLE `attendance_records` MODIFY `attendance_id` INT UNSIGNED NOT NULL');
        }

        if (! $this->isSqlite() && Schema::hasColumn('attendance_records', 'student_id')) {
            DB::statement('ALTER TABLE `attendance_records` MODIFY `student_id` BIGINT UNSIGNED NOT NULL');
        }

        $this->addAttendanceRecordForeigns();
    }

    public function down(): void
    {
        if (! Schema::hasTable('attendance_records')) {
            return;
        }

        $this->dropForeignsForColumns('attendance_records', ['attendance_id', 'student_id']);

        if (! $this->isSqlite() && Schema::hasColumn('attendance_records', 'attendance_id')) {
            DB::statement('ALTER TABLE `attendance_records` MODIFY `attendance_id` INT UNSIGNED NULL');
        }

        if (! $this->isSqlite() && Schema::hasColumn('attendance_records', 'student_id')) {
            DB::statement('ALTER TABLE `attendance_records` MODIFY `student_id` BIGINT UNSIGNED NULL');
        }

        $this->addAttendanceRecordForeigns();
    }

    private function addAttendanceRecordForeigns(): void
    {
        if ($this->isSqlite()) {
            return;
        }

        if (Schema::hasColumn('attendance_records', 'attendance_id') && ! $this->foreignKeyExists('attendance_records', 'attendance_records_attendance_id_foreign')) {
            Schema::table('attendance_records', function (Blueprint $table) {
                $table->foreign('attendance_id', 'attendance_records_attendance_id_foreign')
                    ->references('attendance_id')
                    ->on('attendances')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();
            });
        }

        if (Schema::hasColumn('attendance_records', 'student_id') && ! $this->foreignKeyExists('attendance_records', 'attendance_records_student_id_foreign')) {
            Schema::table('attendance_records', function (Blueprint $table) {
                $table->foreign('student_id', 'attendance_records_student_id_foreign')
                    ->references('student_id')
                    ->on('students')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();
            });
        }
    }

    private function dropForeignsForColumns(string $table, array $columns): void
    {
        if ($this->isSqlite()) {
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

    private function foreignKeyExists(string $table, string $foreignKey): bool
    {
        if ($this->isSqlite()) {
            return false;
        }

        return DB::table('information_schema.TABLE_CONSTRAINTS')
            ->where('TABLE_SCHEMA', DB::getDatabaseName())
            ->where('TABLE_NAME', $table)
            ->where('CONSTRAINT_NAME', $foreignKey)
            ->where('CONSTRAINT_TYPE', 'FOREIGN KEY')
            ->exists();
    }

    private function isSqlite(): bool
    {
        return DB::getDriverName() === 'sqlite';
    }
};
