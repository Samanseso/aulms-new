<?php

use App\Http\Controllers\ForumTopicController;
use Illuminate\Support\Facades\Route;

Route::middleware(['auth', 'role:instructor'])->group(function () {
    Route::get('/instructor/classes/{section}/forum', [ForumTopicController::class, 'index'])->name('instructor.classes.forum');
    Route::get('/instructor/classes/{section}/forum/create', [ForumTopicController::class, 'create'])->name('instructor.classes.forum.create');
    Route::get('/instructor/classes/{section}/forum/{forumTopic}/edit', [ForumTopicController::class, 'edit'])->name('instructor.classes.forum.edit');
    Route::post('/forum-topics', [ForumTopicController::class, 'store'])->name('forum-topics.store');
    Route::patch('/forum-topics/{forumTopic}', [ForumTopicController::class, 'update'])->name('forum-topics.update');
    Route::delete('/forum-topics/{forumTopic}', [ForumTopicController::class, 'destroy'])->name('forum-topics.destroy');
    Route::post('/forum-topics/{forumTopic}/copy', [ForumTopicController::class, 'copy'])->name('forum-topics.copy');
    Route::post('/instructor/classes/{section}/forum/{forumTopic}/pin', [ForumTopicController::class, 'pin'])->name('instructor.classes.forum.pin');
    Route::get('/instructor/classes/{section}/forum/{forumTopic}/posts', [ForumTopicController::class, 'posts'])->name('instructor.classes.forum.posts.index');
    Route::post('/instructor/classes/{section}/forum/{forumTopic}/posts', [ForumTopicController::class, 'storePost'])->name('instructor.classes.forum.posts.store');
    Route::patch('/instructor/classes/{section}/forum/{forumTopic}/posts/{forumPost}', [ForumTopicController::class, 'updatePost'])->name('instructor.classes.forum.posts.update');
    Route::delete('/instructor/classes/{section}/forum/{forumTopic}/posts/{forumPost}', [ForumTopicController::class, 'destroyPost'])->name('instructor.classes.forum.posts.destroy');
});
