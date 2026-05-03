<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * @var list<string>
     */
    private array $tables = [
        'users',
        'students',
        'instructors',
        'branches',
        'departments',
        'courses',
        'subjects',
        'school_year',
        'sections',
        'enrollments',
        'lessons',
        'lesson_files',
        'class_resources',
        'activities',
        'activity_submissions',
        'activity_submission_essays',
        'activity_submission_files',
        'performance_tasks',
        'performance_task_files',
        'performance_task_grades',
        'performance_task_submissions',
        'quizzes',
        'quiz_questions',
        'quiz_responses',
        'forum_topics',
        'forum_topic_posts',
        'attendance_records',
    ];

    public function up(): void
    {
        foreach ($this->tables as $tableName) {
            if (! Schema::hasTable($tableName) || Schema::hasColumn($tableName, 'deleted_at')) {
                continue;
            }

            Schema::table($tableName, function (Blueprint $table) {
                $table->softDeletes();
            });
        }
    }

    public function down(): void
    {
        foreach (array_reverse($this->tables) as $tableName) {
            if (! Schema::hasTable($tableName) || ! Schema::hasColumn($tableName, 'deleted_at')) {
                continue;
            }

            Schema::table($tableName, function (Blueprint $table) {
                $table->dropSoftDeletes();
            });
        }
    }
};
