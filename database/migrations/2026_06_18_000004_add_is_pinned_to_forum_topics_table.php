<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('forum_topics') && ! Schema::hasColumn('forum_topics', 'is_pinned')) {
            Schema::table('forum_topics', function (Blueprint $table) {
                $table->boolean('is_pinned')->default(false)->after('status');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('forum_topics') && Schema::hasColumn('forum_topics', 'is_pinned')) {
            Schema::table('forum_topics', function (Blueprint $table) {
                $table->dropColumn('is_pinned');
            });
        }
    }
};
