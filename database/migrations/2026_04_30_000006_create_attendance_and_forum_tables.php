<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('attendances')) {
            Schema::create('attendances', function (Blueprint $table) {
                $table->increments('attendance_id');
                $table->unsignedInteger('section_id');
                $table->unsignedInteger('subject_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->string('term');
                $table->unsignedInteger('attendance_no');
                $table->string('title');
                $table->dateTime('meeting_at')->nullable()->index();
                $table->longText('notes')->nullable();
                $table->string('status', 50)->default('draft');
                $table->timestamps();

                $table->index(['section_id', 'term']);
                $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('subject_id')->references('subject_id')->on('subjects')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->cascadeOnUpdate()->nullOnDelete();
            });
        }

        if (! Schema::hasTable('forum_topics')) {
            Schema::create('forum_topics', function (Blueprint $table) {
                $table->increments('forum_topic_id');
                $table->unsignedInteger('section_id');
                $table->unsignedInteger('subject_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->string('term');
                $table->unsignedInteger('topic_no');
                $table->string('title');
                $table->longText('description')->nullable();
                $table->dateTime('posted_at')->nullable()->index();
                $table->dateTime('closes_at')->nullable();
                $table->string('status', 50)->default('draft');
                $table->timestamps();

                $table->index(['section_id', 'term']);
                $table->foreign('section_id')->references('section_id')->on('sections')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('subject_id')->references('subject_id')->on('subjects')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('instructor_id')->references('instructor_id')->on('instructors')->cascadeOnUpdate()->nullOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('forum_topics');
        Schema::dropIfExists('attendances');
    }
};
