<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('quiz_responses')) {
            Schema::create('quiz_responses', function (Blueprint $table) {
                $table->id();
                $table->unsignedInteger('quiz_id');
                $table->unsignedBigInteger('user_id');
                $table->string('session_token')->nullable();
                $table->decimal('score', 8, 2)->nullable();
                $table->json('meta')->nullable();
                $table->timestamps();

                $table->index(['quiz_id', 'user_id']);
                $table->index('session_token');
                $table->foreign('quiz_id')->references('quiz_id')->on('quizzes')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('user_id')->references('user_id')->on('users')->cascadeOnUpdate()->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_responses');
    }
};
