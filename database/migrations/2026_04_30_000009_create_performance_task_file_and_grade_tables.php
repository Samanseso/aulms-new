<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('performance_task_files')) {
            Schema::create('performance_task_files', function (Blueprint $table) {
                $table->increments('performance_task_file_id');
                $table->unsignedInteger('performance_task_id');
                $table->string('url', 2048);
                $table->string('original_name')->nullable();
                $table->unsignedBigInteger('uploaded_by')->nullable();
                $table->timestamps();

                $table->foreign('performance_task_id')->references('performance_task_id')->on('performance_tasks')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('uploaded_by')->references('user_id')->on('users')->cascadeOnUpdate()->nullOnDelete();
            });
        }

        if (! Schema::hasTable('performance_task_grades')) {
            Schema::create('performance_task_grades', function (Blueprint $table) {
                $table->id();
                $table->unsignedInteger('performance_task_id');
                $table->unsignedBigInteger('student_id');
                $table->decimal('score', 8, 2)->nullable();
                $table->text('feedback')->nullable();
                $table->dateTime('posted_at')->nullable();
                $table->timestamps();

                $table->unique(['performance_task_id', 'student_id']);
                $table->foreign('performance_task_id')->references('performance_task_id')->on('performance_tasks')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('performance_task_grades');
        Schema::dropIfExists('performance_task_files');
    }
};
