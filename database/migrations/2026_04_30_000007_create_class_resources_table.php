<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('class_resources')) {
            Schema::create('class_resources', function (Blueprint $table) {
                $table->increments('class_resource_id');
                $table->unsignedInteger('section_id');
                $table->unsignedInteger('subject_id');
                $table->unsignedBigInteger('instructor_id')->nullable();
                $table->string('term');
                $table->unsignedInteger('resource_no');
                $table->string('title');
                $table->string('resource_type', 50)->default('file');
                $table->longText('description')->nullable();
                $table->string('url', 2048)->nullable();
                $table->string('original_name')->nullable();
                $table->dateTime('published_at')->nullable()->index();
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
        Schema::dropIfExists('class_resources');
    }
};
