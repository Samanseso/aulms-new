<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('school_year', function (Blueprint $table) {
            $table->increments('school_year_id');
            $table->unsignedSmallInteger('start_year');
            $table->unsignedSmallInteger('end_year');
            $table->boolean('is_active')->default(false);
            $table->timestamps();

            $table->unique(['start_year', 'end_year']);
        });

        Schema::create('subject_loads', function (Blueprint $table) {
            $table->increments('subject_load_id');
            $table->unsignedBigInteger('instructor_id');
            $table->unsignedInteger('course_id');
            $table->unsignedInteger('section_id');
            $table->unsignedInteger('subject_id');
            $table->decimal('total_units', 4, 1)->nullable();
            $table->string('room')->nullable();
            $table->json('schedule_snapshot')->nullable();
            $table->string('thumbnail_path', 2048)->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique('section_id');
            $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->cascadeOnUpdate()->cascadeOnDelete();
            $table->foreign('course_id')->references('course_id')->on('courses')->cascadeOnUpdate()->cascadeOnDelete();
            $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnUpdate()->cascadeOnDelete();
            $table->foreign('subject_id')->references('subject_id')->on('subjects')->cascadeOnUpdate()->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subject_loads');
        Schema::dropIfExists('school_year');
    }
};
