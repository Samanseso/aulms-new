<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('performance_task_submissions')) {
            Schema::create('performance_task_submissions', function (Blueprint $table) {
                $table->id();
                $table->unsignedInteger('performance_task_id');
                $table->unsignedBigInteger('student_id');
                $table->string('submission_url', 2048)->nullable();
                $table->string('file_path', 2048)->nullable();
                $table->string('original_name')->nullable();
                $table->string('status', 50)->default('submitted');
                $table->dateTime('submitted_at')->nullable();
                $table->timestamps();

                $table->index(['performance_task_id', 'student_id'], 'pts_task_student_idx');
                $table->foreign('performance_task_id')->references('performance_task_id')->on('performance_tasks')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
            });
        }

        if (! Schema::hasTable('forum_topic_posts')) {
            Schema::create('forum_topic_posts', function (Blueprint $table) {
                $table->id();
                $table->unsignedInteger('forum_topic_id');
                $table->unsignedBigInteger('user_id');
                $table->text('message');
                $table->timestamps();

                $table->index(['forum_topic_id', 'created_at'], 'forum_posts_topic_created_idx');
                $table->foreign('forum_topic_id')->references('forum_topic_id')->on('forum_topics')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('user_id')->references('user_id')->on('users')->cascadeOnUpdate()->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('forum_topic_posts');
        Schema::dropIfExists('performance_task_submissions');
    }
};
