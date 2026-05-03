<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('activity_submissions')) {
            Schema::create('activity_submissions', function (Blueprint $table) {
                $table->id();
                $table->unsignedInteger('activity_id');
                $table->unsignedBigInteger('student_id');
                $table->string('type', 50)->default('manual');
                $table->unsignedInteger('attempt_number')->default(1);
                $table->boolean('is_latest')->default(true);
                $table->dateTime('submitted_at')->nullable();
                $table->string('timing_status', 50)->nullable();
                $table->string('status', 50)->default('pending');
                $table->decimal('score', 8, 2)->nullable();
                $table->text('feedback')->nullable();
                $table->timestamps();
                $table->softDeletes();

                $table->index(['activity_id', 'student_id', 'is_latest']);
                $table->foreign('activity_id')->references('activity_id')->on('activities')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
            });
        }

        if (! Schema::hasTable('activity_submission_essays')) {
            Schema::create('activity_submission_essays', function (Blueprint $table) {
                $table->id();
                $table->foreignId('submission_id')->constrained('activity_submissions')->cascadeOnUpdate()->cascadeOnDelete();
                $table->longText('essay_text')->nullable();
                $table->unsignedInteger('word_count')->nullable();
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('activity_submission_files')) {
            Schema::create('activity_submission_files', function (Blueprint $table) {
                $table->id();
                $table->foreignId('submission_id')->constrained('activity_submissions')->cascadeOnUpdate()->cascadeOnDelete();
                $table->string('file_name')->nullable();
                $table->string('file_path', 2048)->nullable();
                $table->unsignedBigInteger('file_size')->nullable();
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('activity_submission_files');
        Schema::dropIfExists('activity_submission_essays');
        Schema::dropIfExists('activity_submissions');
    }
};
