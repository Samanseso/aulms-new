<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('activities')) {
            Schema::create('activities', function (Blueprint $table) {
                $table->increments('activity_id');
                $table->unsignedInteger('section_id');
                $table->unsignedInteger('subject_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->string('term');
                $table->unsignedInteger('activity_no');
                $table->string('title');
                $table->longText('instructions')->nullable();
                $table->dateTime('release_at')->nullable();
                $table->dateTime('due_at')->nullable()->index();
                $table->unsignedInteger('max_points')->nullable();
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
        Schema::dropIfExists('activities');
    }
};
