<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('quiz_questions')) {
            Schema::create('quiz_questions', function (Blueprint $table) {
                $table->increments('question_id');
                $table->unsignedInteger('quiz_id');
                $table->string('type', 50);
                $table->longText('prompt');
                $table->string('media_url')->nullable();
                $table->string('media_original_name')->nullable();
                $table->json('options')->nullable();
                $table->json('answer_key')->nullable();
                $table->unsignedInteger('points')->default(1);
                $table->unsignedInteger('sort_order')->default(1);
                $table->boolean('is_required')->default(true);
                $table->unsignedInteger('min_words')->nullable();
                $table->unsignedInteger('max_words')->nullable();
                $table->timestamps();

                $table->index(['quiz_id', 'sort_order']);
                $table->foreign('quiz_id')->references('quiz_id')->on('quizzes')->cascadeOnUpdate()->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_questions');
    }
};
