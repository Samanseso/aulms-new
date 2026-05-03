<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('admin_announcements', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('image', 2048)->nullable();
            $table->dateTime('date_posted')->nullable();
            $table->unsignedInteger('school_year_id')->nullable();
            $table->timestamps();

            $table->foreign('school_year_id')->references('school_year_id')->on('school_year')->cascadeOnUpdate()->nullOnDelete();
        });

        Schema::create('notification_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->boolean('enabled')->default(false);
            $table->unsignedTinyInteger('start_day')->nullable();
            $table->unsignedTinyInteger('end_day')->nullable();
            $table->time('send_out_time')->nullable();
            $table->timestamps();
        });

        Schema::create('generated_reviewers', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('user_id');
            $table->string('reviewer_number')->nullable();
            $table->json('data')->nullable();
            $table->dateTime('completed_at')->nullable();
            $table->timestamps();

            $table->index('reviewer_number');
            $table->foreign('user_id')->references('user_id')->on('users')->cascadeOnUpdate()->cascadeOnDelete();
        });

        Schema::create('audit_logs', function (Blueprint $table) {
            $table->increments('audit_log_id');
            $table->unsignedBigInteger('user_id')->nullable();
            $table->string('action', 150);
            $table->string('auditable_type')->nullable();
            $table->unsignedBigInteger('auditable_id')->nullable();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->json('payload')->nullable();
            $table->timestamps();

            $table->index(['auditable_type', 'auditable_id']);
            $table->foreign('user_id')->references('user_id')->on('users')->cascadeOnUpdate()->nullOnDelete();
        });

        Schema::create('clearance_requests', function (Blueprint $table) {
            $table->increments('clearance_request_id');
            $table->unsignedBigInteger('student_id');
            $table->unsignedInteger('section_id');
            $table->string('status', 50)->default('pending');
            $table->text('remarks')->nullable();
            $table->dateTime('submitted_at')->nullable();
            $table->unsignedBigInteger('reviewed_by')->nullable();
            $table->dateTime('reviewed_at')->nullable();
            $table->timestamps();

            $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
            $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnUpdate()->cascadeOnDelete();
            $table->foreign('reviewed_by')->references('user_id')->on('users')->cascadeOnUpdate()->nullOnDelete();
        });

        Schema::create('payment_proofs', function (Blueprint $table) {
            $table->increments('payment_proof_id');
            $table->unsignedBigInteger('student_id');
            $table->string('reference_number', 100);
            $table->decimal('amount', 10, 2);
            $table->string('status', 50)->default('pending');
            $table->string('proof_path', 2048);
            $table->unsignedBigInteger('reviewed_by')->nullable();
            $table->dateTime('reviewed_at')->nullable();
            $table->timestamps();

            $table->unique('reference_number');
            $table->foreign('student_id')->references('student_id')->on('students')->cascadeOnUpdate()->cascadeOnDelete();
            $table->foreign('reviewed_by')->references('user_id')->on('users')->cascadeOnUpdate()->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payment_proofs');
        Schema::dropIfExists('clearance_requests');
        Schema::dropIfExists('audit_logs');
        Schema::dropIfExists('generated_reviewers');
        Schema::dropIfExists('notification_settings');
        Schema::dropIfExists('admin_announcements');
    }
};
