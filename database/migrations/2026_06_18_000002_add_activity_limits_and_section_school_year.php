<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (Schema::hasTable('activities') && ! Schema::hasColumn('activities', 'max_attempts')) {
            Schema::table('activities', function (Blueprint $table) {
                $table->unsignedInteger('max_attempts')->nullable()->after('max_points');
            });
        }

        if (Schema::hasTable('sections') && Schema::hasTable('school_year') && ! Schema::hasColumn('sections', 'school_year_id')) {
            Schema::table('sections', function (Blueprint $table) {
                $table->unsignedInteger('school_year_id')->nullable()->after('subject_id');
                $table->foreign('school_year_id')->references('school_year_id')->on('school_year')->cascadeOnUpdate()->nullOnDelete();
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('sections') && Schema::hasColumn('sections', 'school_year_id')) {
            Schema::table('sections', function (Blueprint $table) {
                $table->dropForeign(['school_year_id']);
                $table->dropColumn('school_year_id');
            });
        }

        if (Schema::hasTable('activities') && Schema::hasColumn('activities', 'max_attempts')) {
            Schema::table('activities', function (Blueprint $table) {
                $table->dropColumn('max_attempts');
            });
        }
    }
};
