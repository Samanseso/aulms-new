<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('performance_tasks')) {
            Schema::create('performance_tasks', function (Blueprint $table) {
                $table->increments('performance_task_id');
                $table->unsignedInteger('section_id');
                $table->unsignedInteger('subject_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->unsignedInteger('rubric_id')->nullable();
                $table->integer('task_no');
                $table->string('term');
                $table->string('title');
                $table->longText('instructions')->nullable();
                $table->dateTime('release_at')->nullable();
                $table->dateTime('due_at')->nullable()->index();
                $table->unsignedInteger('max_points')->nullable();
                $table->string('status', 50)->default('draft');
                $table->boolean('allow_late_submission')->default(false);
                $table->timestamps();

                $table->index(['section_id', 'term']);
                $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('subject_id')->references('subject_id')->on('subjects')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->cascadeOnUpdate()->nullOnDelete();
                $table->foreign('rubric_id')->references('rubric_id')->on('rubrics')->cascadeOnUpdate()->nullOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('performance_tasks');
    }
};
