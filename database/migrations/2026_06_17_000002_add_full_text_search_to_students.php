<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('students') || \Illuminate\Support\Facades\DB::connection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::table('students', function (Blueprint $table) {
            $table->fullText(['first_name', 'last_name', 'email', 'student_number'], 'students_name_email_number_fulltext');
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('students') || \Illuminate\Support\Facades\DB::connection()->getDriverName() === 'sqlite') {
            return;
        }

        Schema::table('students', function (Blueprint $table) {
            $table->dropFullText('students_name_email_number_fulltext');
        });
    }
};
