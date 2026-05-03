<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('forum_topic_posts')) {
            Schema::create('forum_topic_posts', function (Blueprint $table) {
                $table->id();
                $table->unsignedInteger('forum_topic_id');
                $table->unsignedBigInteger('user_id');
                $table->text('message');
                $table->timestamps();

                $table->index(['forum_topic_id', 'created_at'], 'forum_posts_topic_created_idx');
                $table->foreign('forum_topic_id')->references('forum_topic_id')->on('forum_topics')->cascadeOnUpdate()->cascadeOnDelete();
                $table->foreign('user_id')->references('user_id')->on('users')->cascadeOnUpdate()->cascadeOnDelete();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('forum_topic_posts');
    }
};
