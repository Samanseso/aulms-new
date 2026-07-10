<?php

use App\Http\Controllers\QuizController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/quiz', [QuizController::class, 'quiz'])->name('instructor.classes.quiz');
    Route::get('/instructor/classes/{section}/quiz/create', [QuizController::class, 'createQuiz'])->name('instructor.classes.quiz.create');
    Route::get('/instructor/classes/{section}/quiz/{quiz}', [QuizController::class, 'showQuiz'])->name('instructor.classes.quiz.show');
    Route::get('/instructor/classes/{section}/quiz/{quiz}/questions', [QuizController::class, 'questions'])->name('instructor.classes.quiz.questions');
    Route::get('/instructor/classes/{section}/quiz/{quiz}/edit', [QuizController::class, 'editQuiz'])->name('instructor.classes.quiz.edit');

    Route::get('/instructor/classes/{section}/exam', [QuizController::class, 'exam'])->name('instructor.classes.exam');
    Route::get('/instructor/classes/{section}/exam/create', [QuizController::class, 'createExam'])->name('instructor.classes.exam.create');
    Route::get('/instructor/classes/{section}/exam/{quiz}', [QuizController::class, 'showExam'])->name('instructor.classes.exam.show');
    Route::get('/instructor/classes/{section}/exam/{quiz}/questions', [QuizController::class, 'questions'])->name('instructor.classes.exam.questions');
    Route::get('/instructor/classes/{section}/exam/{quiz}/edit', [QuizController::class, 'editExam'])->name('instructor.classes.exam.edit');

    Route::post('/quizzes', [QuizController::class, 'store'])->name('quizzes.store');
    Route::patch('/quizzes/{quiz}', [QuizController::class, 'update'])->name('quizzes.update');
    Route::delete('/quizzes/{quiz}', [QuizController::class, 'destroy'])->name('quizzes.destroy');
    Route::post('/quizzes/{quiz}/copy', [QuizController::class, 'copy'])->name('quizzes.copy');
    Route::patch('/quizzes/{quiz}/finalize', [QuizController::class, 'finalize'])->name('quizzes.finalize');
    Route::post('/quizzes/{quiz}/questions', [QuizController::class, 'storeQuestion'])->name('quiz-questions.store');
    Route::patch('/quizzes/{quiz}/questions/reorder', [QuizController::class, 'reorderQuestions'])->name('quiz-questions.reorder');
    Route::patch('/quiz-questions/{question}', [QuizController::class, 'updateQuestion'])->name('quiz-questions.update');
    Route::delete('/quiz-questions/{question}', [QuizController::class, 'destroyQuestion'])->name('quiz-questions.destroy');
    Route::post('/quizzes/{quiz}/post-to-students', [QuizController::class, 'postToStudents'])->name('quizzes.post-to-students');
    Route::post('/quiz-responses/{response}/grade', [QuizController::class, 'gradeResponse'])->name('quiz-responses.grade');
});
