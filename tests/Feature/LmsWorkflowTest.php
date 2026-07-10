<?php

use App\Models\User;
use App\Models\Student;
use App\Models\Instructor;
use App\Models\Course;
use App\Models\Subject;
use App\Models\Section;
use App\Models\Enrollment;
use App\Models\Activity;
use App\Models\ActivitySubmission;
use App\Models\Quiz;
use App\Models\Response as QuizResponse;
use App\Models\PerformanceTask;
use App\Models\PerformanceTaskGrade;
use App\Models\ForumTopic;
use App\Models\ForumPost;
use App\Models\LmsNotification;
use App\Models\SchoolYear;
use App\Support\GradeComputationService;
use Carbon\Carbon;
use Illuminate\Support\Str;

function createTestSetup() {
    $branchId = Illuminate\Support\Facades\DB::table('branches')->insertGetId([
        'name' => 'Test ABC Campus',
        'address' => 'Test ABC Campus Address',
        'contact' => 'test@lms.test',
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    $deptId = Illuminate\Support\Facades\DB::table('departments')->insertGetId([
        'branch_id' => $branchId,
        'name' => 'Computer Science Dept',
        'description' => 'Test',
        'created_at' => now(),
        'updated_at' => now(),
    ]);

    $course = Course::create([
        'branch_id' => $branchId,
        'department_id' => $deptId,
        'code' => 'CS',
        'name' => 'Computer Science',
    ]);

    $subject = Subject::create([
        'course_id' => $course->course_id,
        'code' => 'CS101',
        'name' => 'CS 101',
        'units' => 3.0,
        'semester' => '1',
    ]);

    // Create Instructor
    $instructorUser = User::factory()->create([
        'role' => 'instructor',
        'status' => 'active',
    ]);

    $instructor = Instructor::create([
        'first_name' => 'John',
        'last_name' => 'Doe',
        'email' => $instructorUser->email,
        'branch_id' => $branchId,
        'department_id' => $deptId,
        'user_id' => $instructorUser->user_id,
    ]);

    // Create School Year
    $schoolYear = SchoolYear::updateOrCreate([
        'start_year' => 2026,
        'end_year' => 2027,
    ], [
        'is_active' => true,
    ]);

    // Create Section
    $section = Section::create([
        'course_id' => $course->course_id,
        'subject_id' => $subject->subject_id,
        'instructor_id' => $instructor->instructor_id,
        'school_year_id' => $schoolYear->school_year_id,
        'code' => 'CS1A',
        'schedule' => json_encode(['MON']),
    ]);

    // Create Student
    $studentUser = User::factory()->create([
        'role' => 'student',
        'status' => 'active',
    ]);

    $student = Student::create([
        'first_name' => 'Jane',
        'last_name' => 'Doe',
        'email' => $studentUser->email,
        'year_level' => 1,
        'user_id' => $studentUser->user_id,
        'student_number' => 'STUD-2026-001',
        'course_id' => $course->course_id,
        'branch_id' => $branchId,
    ]);

    // Enroll student
    $enrollment = Enrollment::create([
        'section_id' => $section->section_id,
        'student_id' => $student->student_id,
        'status' => 'enrolled',
        'enrolled_at' => now()->toDateString(),
    ]);

    return compact('instructorUser', 'instructor', 'studentUser', 'student', 'section', 'course', 'subject', 'schoolYear');
}

test('student is limited by activity max attempts', function () {
    $setup = createTestSetup();

    $activity = Activity::create([
        'section_id' => $setup['section']->section_id,
        'subject_id' => $setup['subject']->subject_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'term' => 'Preliminaries',
        'activity_no' => 1,
        'title' => 'Activity 1',
        'max_points' => 100,
        'max_attempts' => 1,
        'status' => 'published',
    ]);

    // First attempt - should succeed
    $response = $this->actingAs($setup['studentUser'])
        ->post("/lms/classes/{$setup['section']->section_id}/activity/{$activity->activity_id}/submissions", [
            'essay_text' => 'This is my first attempt.',
        ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('activity_submissions', [
        'activity_id' => $activity->activity_id,
        'student_id' => $setup['student']->student_id,
        'attempt_number' => 1,
    ]);

    // Second attempt - should be blocked by validation exception
    $response2 = $this->actingAs($setup['studentUser'])
        ->post("/lms/classes/{$setup['section']->section_id}/activity/{$activity->activity_id}/submissions", [
            'essay_text' => 'This is my second attempt.',
        ]);

    $response2->assertSessionHasErrors('essay_text');
});

test('quiz window rules and time limits are validated', function () {
    $setup = createTestSetup();

    // 1. Quiz opens tomorrow (not open yet)
    $upcomingQuiz = Quiz::create([
        'section_id' => $setup['section']->section_id,
        'course_id' => $setup['course']->course_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'type' => 'quiz',
        'term' => 'Preliminaries',
        'quiz_no' => 1,
        'title' => 'Upcoming Quiz',
        'status' => 'published',
        'opens_at' => now()->addDay()->toDateTimeString(),
        'closes_at' => now()->addDays(2)->toDateTimeString(),
        'time_limit_minutes' => 30,
        'attempts_allowed' => 1,
        'total_points' => 10,
        'randomize_questions' => false,
        'show_results_immediately' => true,
    ]);

    $response = $this->actingAs($setup['studentUser'])
        ->post("/lms/classes/{$setup['section']->section_id}/quiz/{$upcomingQuiz->quiz_id}/start");

    $response->assertStatus(403);
    $response->assertJsonPath('error', 'This assessment is not open yet.');

    // 2. Quiz closed yesterday
    $closedQuiz = Quiz::create([
        'section_id' => $setup['section']->section_id,
        'course_id' => $setup['course']->course_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'type' => 'quiz',
        'term' => 'Preliminaries',
        'quiz_no' => 2,
        'title' => 'Closed Quiz',
        'status' => 'published',
        'opens_at' => now()->subDays(2)->toDateTimeString(),
        'closes_at' => now()->subDay()->toDateTimeString(),
        'time_limit_minutes' => 30,
        'attempts_allowed' => 1,
        'total_points' => 10,
        'randomize_questions' => false,
        'show_results_immediately' => true,
    ]);

    $response2 = $this->actingAs($setup['studentUser'])
        ->post("/lms/classes/{$setup['section']->section_id}/quiz/{$closedQuiz->quiz_id}/start");

    $response2->assertStatus(403);
    $response2->assertJsonPath('error', 'This assessment is already closed.');
});

test('instructor can pin forum topics and sorting prioritizes pinned ones', function () {
    $setup = createTestSetup();

    $topicA = ForumTopic::create([
        'section_id' => $setup['section']->section_id,
        'subject_id' => $setup['subject']->subject_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'term' => 'Preliminaries',
        'topic_no' => 1,
        'title' => 'Topic A (Unpinned)',
        'status' => 'published',
        'is_pinned' => false,
    ]);

    $topicB = ForumTopic::create([
        'section_id' => $setup['section']->section_id,
        'subject_id' => $setup['subject']->subject_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'term' => 'Preliminaries',
        'topic_no' => 2,
        'title' => 'Topic B (Pinned)',
        'status' => 'published',
        'is_pinned' => true,
    ]);

    // Verify instructor can toggle pin status via POST
    $response = $this->actingAs($setup['instructorUser'])
        ->post("/instructor/classes/{$setup['section']->section_id}/forum/{$topicA->forum_topic_id}/pin");

    $response->assertRedirect();
    $this->assertTrue((bool) $topicA->fresh()->is_pinned);

    // Toggle back to unpinned to test sorting logic
    $topicA = $topicA->fresh();
    $topicA->update(['is_pinned' => false]);

    // Student visits forum page - topics list should sort Pinned (Topic B) first
    $responseStudent = $this->actingAs($setup['studentUser'])
        ->get("/lms/classes/{$setup['section']->section_id}/forum");

    $responseStudent->assertOk();
    $topics = $responseStudent->viewData('page')['props']['forumTopics'];
    $topicList = isset($topics['data']) ? $topics['data'] : $topics;

    // Topic B (pinned) must be the first item
    $this->assertEquals($topicB->forum_topic_id, $topicList[0]['forum_topic_id']);
});

test('gradebook computes consolidated grades correctly', function () {
    $setup = createTestSetup();

    // 1. Create an activity worth 100 points, student gets 80
    $activity = Activity::create([
        'section_id' => $setup['section']->section_id,
        'subject_id' => $setup['subject']->subject_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'term' => 'Preliminaries',
        'activity_no' => 1,
        'title' => 'Activity 1',
        'max_points' => 100,
        'status' => 'published',
    ]);

    ActivitySubmission::create([
        'activity_id' => $activity->activity_id,
        'student_id' => $setup['student']->student_id,
        'attempt_number' => 1,
        'is_latest' => true,
        'score' => 80.0,
        'status' => 'graded',
    ]);

    // 2. Create a quiz worth 20 points, student gets 15
    $quiz = Quiz::create([
        'section_id' => $setup['section']->section_id,
        'course_id' => $setup['course']->course_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'type' => 'quiz',
        'term' => 'Preliminaries',
        'quiz_no' => 1,
        'title' => 'Quiz 1',
        'status' => 'published',
        'total_points' => 20,
        'randomize_questions' => false,
        'show_results_immediately' => true,
    ]);

    QuizResponse::create([
        'quiz_id' => $quiz->quiz_id,
        'user_id' => $setup['studentUser']->user_id,
        'session_token' => 'dummy',
        'score' => 15.0,
    ]);

    // 3. Create a performance task worth 50 points, student gets 45
    $task = PerformanceTask::create([
        'section_id' => $setup['section']->section_id,
        'subject_id' => $setup['subject']->subject_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'term' => 'Preliminaries',
        'task_no' => 1,
        'title' => 'Performance Task 1',
        'max_points' => 50,
        'status' => 'published',
        'allow_late_submission' => false,
    ]);

    PerformanceTaskGrade::create([
        'performance_task_id' => $task->performance_task_id,
        'student_id' => $setup['student']->student_id,
        'score' => 45.0,
        'posted_at' => now(),
    ]);

    // Compute via GradeComputationService
    $service = new GradeComputationService();
    $summary = $service->studentSectionSummary($setup['section'], $setup['student']);

    // Component percent check:
    // Activities: 80 / 100 = 80.00%
    // Quizzes: 15 / 20 = 75.00%
    // Performance Tasks: 45 / 50 = 90.00%
    // Attendance: no attendances exist -> ignored from weighted average
    
    // Weights:
    // Activities weight = 20
    // Quizzes weight = 30
    // Performance Tasks weight = 40
    // Total used weights = 20 + 30 + 40 = 90
    // Weighted grade = ((80 * 20/100) + (75 * 30/100) + (90 * 40/100)) / (90/100) * 100
    // Weighted grade = (16 + 22.5 + 36) / 0.9 = 74.5 / 0.9 = 82.78%

    $prelimGrade = collect($summary['terms'])->where('term', 'Preliminaries')->first();
    $this->assertNotNull($prelimGrade);
    $this->assertEquals(82.78, $prelimGrade['grade']);
});

test('grade posting dispatches notifications to students', function () {
    $setup = createTestSetup();

    $task = PerformanceTask::create([
        'section_id' => $setup['section']->section_id,
        'subject_id' => $setup['subject']->subject_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'term' => 'Preliminaries',
        'task_no' => 1,
        'title' => 'PT 1',
        'max_points' => 100,
        'status' => 'published',
        'allow_late_submission' => false,
    ]);

    // Instructor posts grades
    $response = $this->actingAs($setup['instructorUser'])
        ->post("/performance-tasks/{$task->performance_task_id}/grades", [
            'grades' => [
                [
                    'student_id' => $setup['student']->student_id,
                    'score' => 95.0,
                    'feedback' => 'Great job!',
                ]
            ]
        ]);

    $response->assertRedirect();

    // Assert a notification was created
    $this->assertDatabaseHas('lms_notifications', [
        'user_id' => $setup['studentUser']->user_id,
        'type' => 'performance_task_graded',
        'title' => 'Performance task graded: PT 1',
    ]);
});

test('student policy controls prevent modifying other student posts', function () {
    $setup = createTestSetup();

    $anotherStudentUser = User::factory()->create([
        'role' => 'student',
        'status' => 'active',
    ]);

    $topic = ForumTopic::create([
        'section_id' => $setup['section']->section_id,
        'subject_id' => $setup['subject']->subject_id,
        'instructor_id' => $setup['instructor']->instructor_id,
        'term' => 'Preliminaries',
        'topic_no' => 1,
        'title' => 'Topic 1',
        'status' => 'published',
    ]);

    $post = ForumPost::create([
        'forum_topic_id' => $topic->forum_topic_id,
        'user_id' => $setup['studentUser']->user_id,
        'message' => 'Original student message.',
    ]);

    // Another student tries to edit the post - should be forbidden (403)
    $response = $this->actingAs($anotherStudentUser)
        ->patch("/lms/classes/{$setup['section']->section_id}/forum/{$topic->forum_topic_id}/posts/{$post->id}", [
            'message' => 'Hacked message.',
        ]);

    $response->assertStatus(403);
    $this->assertEquals('Original student message.', $post->fresh()->message);
});
