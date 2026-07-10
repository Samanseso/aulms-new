<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('branches')) {
            Schema::create('branches', function (Blueprint $table) {
                $table->id('branch_id');
                $table->string('name');
                $table->string('address', 2048)->nullable();
                $table->string('contact')->nullable();
                $table->timestamps();
            });
        }

        if (! Schema::hasTable('departments')) {
            Schema::create('departments', function (Blueprint $table) {
                $table->id('department_id');
                $table->unsignedBigInteger('branch_id');
                $table->string('name');
                $table->text('description')->nullable();
                $table->timestamps();

                $table->foreign('branch_id')->references('branch_id')->on('branches')->cascadeOnDelete();
            });
        }

        if (! Schema::hasTable('courses')) {
            Schema::create('courses', function (Blueprint $table) {
                $table->id('course_id');
                $table->unsignedBigInteger('branch_id');
                $table->unsignedBigInteger('department_id');
                $table->string('name');
                $table->string('code')->unique();
                $table->timestamps();

                $table->foreign('branch_id')->references('branch_id')->on('branches')->cascadeOnDelete();
                $table->foreign('department_id')->references('department_id')->on('departments')->cascadeOnDelete();
            });
        }

        if (! Schema::hasTable('subjects')) {
            Schema::create('subjects', function (Blueprint $table) {
                $table->id('subject_id');
                $table->unsignedBigInteger('course_id');
                $table->string('name');
                $table->string('code')->nullable();
                $table->decimal('units', 4, 1)->nullable();
                $table->string('semester');
                $table->timestamps();

                $table->foreign('course_id')->references('course_id')->on('courses')->cascadeOnDelete();
            });
        }

        if (! Schema::hasTable('instructors')) {
            Schema::create('instructors', function (Blueprint $table) {
                $table->id('instructor_id');
                $table->string('first_name');
                $table->string('last_name');
                $table->string('email')->unique();
                $table->unsignedBigInteger('branch_id')->nullable();
                $table->unsignedBigInteger('department_id')->nullable();
                $table->unsignedBigInteger('user_id')->nullable();
                $table->timestamps();
                $table->softDeletes();

                $table->foreign('branch_id')->references('branch_id')->on('branches')->nullOnDelete();
                $table->foreign('department_id')->references('department_id')->on('departments')->nullOnDelete();
                $table->foreign('user_id')->references('user_id')->on('users')->cascadeOnDelete();
            });
        }

        if (! Schema::hasTable('students')) {
            Schema::create('students', function (Blueprint $table) {
                $table->id('student_id');
                $table->string('first_name');
                $table->string('middle_name')->nullable();
                $table->string('last_name');
                $table->string('email')->unique();
                $table->unsignedInteger('year_level');
                $table->unsignedBigInteger('user_id')->nullable();
                $table->string('student_number')->unique();
                $table->unsignedBigInteger('course_id')->nullable();
                $table->unsignedBigInteger('branch_id')->nullable();
                $table->timestamps();
                $table->softDeletes();

                $table->foreign('user_id')->references('user_id')->on('users')->cascadeOnDelete();
                $table->foreign('course_id')->references('course_id')->on('courses')->nullOnDelete();
                $table->foreign('branch_id')->references('branch_id')->on('branches')->nullOnDelete();
            });
        }

        if (! Schema::hasTable('sections')) {
            Schema::create('sections', function (Blueprint $table) {
                $table->id('section_id');
                $table->unsignedBigInteger('course_id');
                $table->unsignedBigInteger('subject_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->unsignedInteger('school_year_id')->nullable();
                $table->string('code')->unique();
                $table->text('schedule')->nullable();
                $table->string('meeting_url', 2048)->nullable();
                $table->time('meeting_starts_at')->nullable();
                $table->time('meeting_ends_at')->nullable();
                $table->timestamps();
                $table->softDeletes();

                $table->foreign('course_id')->references('course_id')->on('courses')->cascadeOnDelete();
                $table->foreign('subject_id')->references('subject_id')->on('subjects')->cascadeOnDelete();
                $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->nullOnDelete();
                $table->foreign('school_year_id')->references('school_year_id')->on('school_year')->nullOnDelete();
            });
        }

        if (! Schema::hasTable('enrollments')) {
            Schema::create('enrollments', function (Blueprint $table) {
                $table->id('enrollment_id');
                $table->unsignedBigInteger('section_id');
                $table->unsignedBigInteger('student_id');
                $table->string('status', 50)->default('enrolled');
                $table->date('enrolled_at')->nullable();
                $table->date('dropped_at')->nullable();
                $table->decimal('final_grade', 5, 2)->nullable();
                $table->text('remarks')->nullable();
                $table->timestamps();

                $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnDelete();
                $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnDelete();
                $table->unique(['section_id', 'student_id']);
            });
        }
        if (! Schema::hasTable('rubrics')) {
            Schema::create('rubrics', function (Blueprint $table) {
                $table->id('rubric_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->string('title');
                $table->text('description')->nullable();
                $table->boolean('is_public')->default(false);
                $table->timestamps();

                $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->nullOnDelete();
            });
        }

        if (! Schema::hasTable('quizzes')) {
            Schema::create('quizzes', function (Blueprint $table) {
                $table->id('quiz_id');
                $table->unsignedBigInteger('section_id');
                $table->unsignedBigInteger('course_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->string('type');
                $table->string('term');
                $table->unsignedInteger('quiz_no');
                $table->unsignedInteger('show_results_after_days')->nullable();
                $table->string('title');
                $table->text('description')->nullable();
                $table->text('instructions')->nullable();
                $table->string('status');
                $table->dateTime('opens_at')->nullable();
                $table->dateTime('closes_at')->nullable();
                $table->unsignedInteger('time_limit_minutes')->nullable();
                $table->unsignedInteger('attempts_allowed')->nullable();
                $table->decimal('total_points', 8, 2)->nullable();
                $table->boolean('randomize_questions')->default(false);
                $table->boolean('show_results_immediately')->default(true);
                $table->timestamps();
                $table->softDeletes();

                $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnDelete();
                $table->foreign('course_id')->references('course_id')->on('courses')->cascadeOnDelete();
                $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->nullOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('quizzes');
        Schema::dropIfExists('rubrics');
        Schema::dropIfExists('enrollments');
        Schema::dropIfExists('sections');
        Schema::dropIfExists('students');
        Schema::dropIfExists('instructors');
        Schema::dropIfExists('subjects');
        Schema::dropIfExists('courses');
        Schema::dropIfExists('departments');
        Schema::dropIfExists('branches');
    }
};
