<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const TERMS = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];

    public function up(): void
    {
        if (! Schema::hasTable('lessons')) {
            return;
        }

        if (Schema::hasColumn('lessons', 'module') && ! Schema::hasColumn('lessons', 'term')) {
            Schema::table('lessons', function (Blueprint $table) {
                $table->renameColumn('module', 'term');
            });
        }

        if (! Schema::hasColumn('lessons', 'term')) {
            Schema::table('lessons', function (Blueprint $table) {
                $table->string('term')->nullable()->after('instructor_id');
            });
        }

        DB::table('lessons')->whereIn('term', ['1', '2'])->update(['term' => 'Preliminaries']);
        DB::table('lessons')->whereIn('term', ['3', '4'])->update(['term' => 'Midterm']);
        DB::table('lessons')->whereIn('term', ['5', '6'])->update(['term' => 'Semi-finals']);
        DB::table('lessons')->whereIn('term', ['7', '8'])->update(['term' => 'Finals']);
        DB::table('lessons')->whereNull('term')->orWhereNotIn('term', self::TERMS)->update(['term' => 'Preliminaries']);
    }

    public function down(): void
    {
        if (! Schema::hasTable('lessons')) {
            return;
        }

        if (Schema::hasColumn('lessons', 'term') && ! Schema::hasColumn('lessons', 'module')) {
            Schema::table('lessons', function (Blueprint $table) {
                $table->renameColumn('term', 'module');
            });
        }
    }
};
