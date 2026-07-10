<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('instructors') || DB::connection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::table('instructors', function (Blueprint $table) {
            $table->fullText(['first_name', 'last_name', 'email'], 'instructors_name_email_fulltext');
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('instructors') || DB::connection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::table('instructors', function (Blueprint $table) {
            $table->dropFullText('instructors_name_email_fulltext');
        });
    }
};
