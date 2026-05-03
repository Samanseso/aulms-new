<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('quiz_questions')) {
            return;
        }

        $addMediaUrl = ! Schema::hasColumn('quiz_questions', 'media_url');
        $addMediaOriginalName = ! Schema::hasColumn('quiz_questions', 'media_original_name');
        $addMinWords = ! Schema::hasColumn('quiz_questions', 'min_words');
        $addMaxWords = ! Schema::hasColumn('quiz_questions', 'max_words');

        if ($addMediaUrl || $addMediaOriginalName || $addMinWords || $addMaxWords) {
            $mediaUrlAfter = Schema::hasColumn('quiz_questions', 'question_text') ? 'question_text' : 'prompt';
            $mediaOriginalNameAfter = $addMediaUrl ? 'media_url' : (Schema::hasColumn('quiz_questions', 'media_url') ? 'media_url' : $mediaUrlAfter);
            $minWordsAfter = Schema::hasColumn('quiz_questions', 'is_required') ? 'is_required' : 'answer_key';

            Schema::table('quiz_questions', function (Blueprint $table) use ($addMediaUrl, $addMediaOriginalName, $addMinWords, $addMaxWords, $mediaUrlAfter, $mediaOriginalNameAfter, $minWordsAfter) {
                if ($addMediaUrl) {
                    $table->string('media_url')->nullable()->after($mediaUrlAfter);
                }

                if ($addMediaOriginalName) {
                    $table->string('media_original_name')->nullable()->after($mediaOriginalNameAfter);
                }

                if ($addMinWords) {
                    $table->unsignedInteger('min_words')->nullable()->after($minWordsAfter);
                }

                if ($addMaxWords) {
                    $table->unsignedInteger('max_words')->nullable()->after($addMinWords ? 'min_words' : $minWordsAfter);
                }
            });
        }
    }

    public function down(): void
    {
        if (! Schema::hasTable('quiz_questions')) {
            return;
        }

        $dropMediaOriginalName = Schema::hasColumn('quiz_questions', 'media_original_name');
        $dropMediaUrl = Schema::hasColumn('quiz_questions', 'media_url');
        $dropMaxWords = Schema::hasColumn('quiz_questions', 'max_words');
        $dropMinWords = Schema::hasColumn('quiz_questions', 'min_words');

        if ($dropMediaOriginalName || $dropMediaUrl || $dropMaxWords || $dropMinWords) {
            Schema::table('quiz_questions', function (Blueprint $table) use ($dropMediaOriginalName, $dropMediaUrl, $dropMaxWords, $dropMinWords) {
                if ($dropMaxWords) {
                    $table->dropColumn('max_words');
                }

                if ($dropMinWords) {
                    $table->dropColumn('min_words');
                }

                if ($dropMediaOriginalName) {
                    $table->dropColumn('media_original_name');
                }

                if ($dropMediaUrl) {
                    $table->dropColumn('media_url');
                }
            });
        }
    }
};
