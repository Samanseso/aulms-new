<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('quizzes')) {
            return;
        }

        $addType = ! Schema::hasColumn('quizzes', 'type');
        $addTerm = ! Schema::hasColumn('quizzes', 'term');
        $addQuizNo = ! Schema::hasColumn('quizzes', 'quiz_no');
        $addShowResultsAfterDays = ! Schema::hasColumn('quizzes', 'show_results_after_days');

        if ($addType) {
            Schema::table('quizzes', function (Blueprint $table) {
                $table->string('type', 50)->default('quiz')->after('instructor_id')->index();
            });
        }

        if ($addTerm) {
            Schema::table('quizzes', function (Blueprint $table) {
                $table->string('term')->default('Preliminaries')->after('type')->index();
            });
        }

        if ($addQuizNo) {
            Schema::table('quizzes', function (Blueprint $table) {
                $table->unsignedInteger('quiz_no')->nullable()->after('term');
            });
        }

        if ($addShowResultsAfterDays) {
            Schema::table('quizzes', function (Blueprint $table) {
                $table->unsignedInteger('show_results_after_days')->nullable()->after('quiz_no');
            });
        }

        if (Schema::hasColumn('quizzes', 'type')) {
            DB::table('quizzes')->whereNull('type')->update(['type' => 'quiz']);
        }

        if (Schema::hasColumn('quizzes', 'term')) {
            DB::table('quizzes')->whereNull('term')->update(['term' => 'Preliminaries']);
        }
    }

    public function down(): void
    {
        if (! Schema::hasTable('quizzes')) {
            return;
        }

        $dropQuizNo = Schema::hasColumn('quizzes', 'quiz_no');
        $dropShowResultsAfterDays = Schema::hasColumn('quizzes', 'show_results_after_days');
        $dropTerm = Schema::hasColumn('quizzes', 'term');
        $dropType = Schema::hasColumn('quizzes', 'type');

        if ($dropQuizNo || $dropShowResultsAfterDays || $dropTerm || $dropType) {
            Schema::table('quizzes', function (Blueprint $table) use ($dropQuizNo, $dropShowResultsAfterDays, $dropTerm, $dropType) {
                if ($dropShowResultsAfterDays) {
                    $table->dropColumn('show_results_after_days');
                }

                if ($dropQuizNo) {
                    $table->dropColumn('quiz_no');
                }

                if ($dropTerm) {
                    $table->dropColumn('term');
                }

                if ($dropType) {
                    $table->dropColumn('type');
                }
            });
        }
    }
};
