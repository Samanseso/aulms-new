<?php

namespace App\Support;

use App\Models\Quiz;
use Illuminate\Support\Str;

class QuizScoringService
{
    public function objectiveScore(Quiz $quiz, array $answers): float
    {
        $quiz->loadMissing('questions');
        $score = 0.0;

        foreach ($quiz->questions as $question) {
            if ($question->type === 'essay') {
                continue;
            }

            $key = (string) $question->question_id;
            $answer = $answers[$key] ?? $answers[$question->question_id] ?? null;
            $answerKey = array_values(array_filter((array) ($question->answer_key ?? []), fn ($value) => filled($value)));
            $points = (float) $question->points;

            if ($points <= 0 || empty($answerKey)) {
                continue;
            }

            if ($question->type === 'enumeration') {
                $given = array_map(fn ($value) => $this->normalise($value), (array) $answer);
                $expected = array_map(fn ($value) => $this->normalise($value), $answerKey);
                $matches = 0;

                foreach ($expected as $expectedAnswer) {
                    if (in_array($expectedAnswer, $given, true)) {
                        $matches++;
                    }
                }

                $score += $points * ($matches / max(1, count($expected)));
                continue;
            }

            $normalised = $this->normalise(is_array($answer) ? reset($answer) : $answer);
            $expected = array_map(fn ($value) => $this->normalise($value), $answerKey);

            if (in_array($normalised, $expected, true)) {
                $score += $points;
            }
        }

        return round($score, 2);
    }

    public function hasManualQuestions(Quiz $quiz): bool
    {
        $quiz->loadMissing('questions');

        return $quiz->questions->contains(fn ($question) => $question->type === 'essay');
    }

    public function manualScore(Quiz $quiz, array $manualScores): float
    {
        $quiz->loadMissing('questions');
        $score = 0.0;

        foreach ($quiz->questions->where('type', 'essay') as $question) {
            $raw = $manualScores[(string) $question->question_id] ?? $manualScores[$question->question_id] ?? null;

            if ($raw === null || $raw === '') {
                continue;
            }

            $score += min(max((float) $raw, 0), (float) $question->points);
        }

        return round($score, 2);
    }

    public function finalScore(Quiz $quiz, array $answers, array $manualScores): float
    {
        return round($this->objectiveScore($quiz, $answers) + $this->manualScore($quiz, $manualScores), 2);
    }

    private function normalise(mixed $value): string
    {
        return Str::lower(trim((string) $value));
    }
}
