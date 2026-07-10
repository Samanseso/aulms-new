<?php

use App\Models\Quiz;
use App\Models\QuizQuestion;
use App\Support\QuizScoringService;
use Illuminate\Support\Collection;

uses(Tests\TestCase::class);

function quizWithQuestions(array $questions): Quiz
{
    $quiz = new Quiz(['total_points' => collect($questions)->sum('points')]);
    $quiz->setRelation('questions', new Collection(array_map(function (array $attributes) {
        $question = new QuizQuestion($attributes);
        $question->setAttribute('question_id', $attributes['question_id']);

        return $question;
    }, $questions)));

    return $quiz;
}

it('scores objective quiz answers and partial enumeration matches', function () {
    $quiz = quizWithQuestions([
        [
            'question_id' => 1,
            'type' => 'identification',
            'points' => 5,
            'answer_key' => ['Laravel'],
        ],
        [
            'question_id' => 2,
            'type' => 'enumeration',
            'points' => 6,
            'answer_key' => ['red', 'green', 'blue'],
        ],
        [
            'question_id' => 3,
            'type' => 'essay',
            'points' => 10,
            'answer_key' => [],
        ],
    ]);

    $score = (new QuizScoringService())->objectiveScore($quiz, [
        '1' => ' laravel ',
        '2' => ['blue', 'yellow', 'red'],
        '3' => 'Essay answers require manual grading.',
    ]);

    expect($score)->toBe(9.0);
});

it('caps manual essay scores and combines final score', function () {
    $quiz = quizWithQuestions([
        [
            'question_id' => 1,
            'type' => 'identification',
            'points' => 5,
            'answer_key' => ['API'],
        ],
        [
            'question_id' => 2,
            'type' => 'essay',
            'points' => 10,
            'answer_key' => [],
        ],
    ]);

    $scoring = new QuizScoringService();

    expect($scoring->manualScore($quiz, ['2' => 15]))->toBe(10.0)
        ->and($scoring->finalScore($quiz, ['1' => 'api'], ['2' => 7.5]))->toBe(12.5)
        ->and($scoring->hasManualQuestions($quiz))->toBeTrue();
});
