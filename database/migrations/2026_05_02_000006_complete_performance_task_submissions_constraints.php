<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('performance_task_submissions')) {
            return;
        }

        Schema::table('performance_task_submissions', function (Blueprint $table) {
            if (! Schema::hasIndex('performance_task_submissions', ['performance_task_id', 'student_id'])) {
                $table->index(['performance_task_id', 'student_id'], 'pts_task_student_idx');
            }

            $foreignKeys = Schema::getForeignKeys('performance_task_submissions');
            $hasTaskForeign = collect($foreignKeys)->contains(fn ($key) => in_array('performance_task_id', $key['columns'] ?? [], true));
            $hasStudentForeign = collect($foreignKeys)->contains(fn ($key) => in_array('student_id', $key['columns'] ?? [], true));

            if (! $hasTaskForeign) {
                $table->foreign('performance_task_id', 'pts_task_fk')->references('performance_task_id')->on('performance_tasks')->cascadeOnUpdate()->cascadeOnDelete();
            }

            if (! $hasStudentForeign) {
                $table->foreign('student_id', 'pts_student_fk')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('performance_task_submissions')) {
            return;
        }

        Schema::table('performance_task_submissions', function (Blueprint $table) {
            $foreignKeys = Schema::getForeignKeys('performance_task_submissions');

            if (collect($foreignKeys)->contains(fn ($key) => ($key['name'] ?? null) === 'pts_task_fk')) {
                $table->dropForeign('pts_task_fk');
            }

            if (collect($foreignKeys)->contains(fn ($key) => ($key['name'] ?? null) === 'pts_student_fk')) {
                $table->dropForeign('pts_student_fk');
            }

            if (Schema::hasIndex('performance_task_submissions', 'pts_task_student_idx')) {
                $table->dropIndex('pts_task_student_idx');
            }
        });
    }
};
