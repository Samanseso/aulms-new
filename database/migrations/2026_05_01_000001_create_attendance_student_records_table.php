<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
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
                $table->foreign('attendance_id')
                    ->references('attendance_id')
                    ->on('attendances')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();
                $table->foreign('student_id')
                    ->references('student_id')
                    ->on('students')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('attendance_student_records');
    }
};
