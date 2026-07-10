<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\Lesson;
use App\Models\Activity;
use App\Models\PerformanceTask;
use App\Models\Quiz;
use App\Models\QuizQuestion;

class LmsContentSeeder extends Seeder
{
    public function run(): void
    {
        // Ensure section 113 is updated to have Alice Santos (instructor_id = 1)
        DB::table('sections')->where('section_id', 113)->update([
            'instructor_id' => 1,
            'updated_at' => now(),
        ]);

        $sectionId = 113;
        $subjectId = 113;
        $courseId = 1;
        $instructorId = 1;

        // Seed 10 Lessons
        $terms = ['Preliminaries', 'Midterm', 'Semi-finals', 'Finals'];
        for ($i = 1; $i <= 10; $i++) {
            if ($i <= 3) {
                $term = 'Preliminaries';
            } elseif ($i <= 6) {
                $term = 'Midterm';
            } elseif ($i <= 8) {
                $term = 'Semi-finals';
            } else {
                $term = 'Finals';
            }

            Lesson::updateOrCreate(
                [
                    'section_id' => $sectionId,
                    'subject_id' => $subjectId,
                    'lesson_no' => $i,
                ],
                [
                    'instructor_id' => $instructorId,
                    'term' => $term,
                    'title' => "Lesson $i: " . $this->getLessonTitle($i),
                    'description' => "This is the detailed description and overview for Lesson $i of Introduction to Computing. It covers all core competencies and learning objectives.",
                    'embed_code' => '<iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe>',
                    'published_at' => now(),
                ]
            );
        }

        // Seed 3 Activities
        for ($i = 1; $i <= 3; $i++) {
            $term = $terms[$i - 1];
            Activity::updateOrCreate(
                [
                    'section_id' => $sectionId,
                    'subject_id' => $subjectId,
                    'activity_no' => $i,
                ],
                [
                    'instructor_id' => $instructorId,
                    'term' => $term,
                    'title' => "Activity $i: " . $this->getActivityTitle($i),
                    'instructions' => "<p>Please complete this activity carefully. Double check all inputs and write-ups before submitting.</p>",
                    'release_at' => now(),
                    'due_at' => now()->addDays(7),
                    'max_points' => 50,
                    'max_attempts' => 1,
                    'status' => 'published',
                ]
            );
        }

        // Seed 3 Performance Tasks
        for ($i = 1; $i <= 3; $i++) {
            $term = $terms[$i - 1];
            PerformanceTask::updateOrCreate(
                [
                    'section_id' => $sectionId,
                    'subject_id' => $subjectId,
                    'task_no' => $i,
                ],
                [
                    'instructor_id' => $instructorId,
                    'term' => $term,
                    'title' => "Performance Task $i: " . $this->getPerformanceTaskTitle($i),
                    'instructions' => "<p>Work on this performance task either individually or in your assigned groups. Submit a PDF report detailing your process and results.</p>",
                    'release_at' => now(),
                    'due_at' => now()->addDays(14),
                    'max_points' => 100,
                    'status' => 'published',
                    'allow_late_submission' => false,
                ]
            );
        }

        // Seed 3 Quizzes (each with 10 questions)
        for ($i = 1; $i <= 3; $i++) {
            $term = $terms[$i - 1];
            $quiz = Quiz::updateOrCreate(
                [
                    'section_id' => $sectionId,
                    'course_id' => $courseId,
                    'quiz_no' => $i,
                    'type' => 'quiz',
                ],
                [
                    'instructor_id' => $instructorId,
                    'term' => $term,
                    'show_results_after_days' => 1,
                    'title' => "Quiz $i: " . $this->getQuizTitle($i),
                    'description' => "Objective check on content from modules.",
                    'instructions' => "<p>You have 15 minutes. Attempt allowed: 1.</p>",
                    'status' => 'published',
                    'opens_at' => now()->toDateTimeString(),
                    'closes_at' => now()->addDays(7)->toDateTimeString(),
                    'time_limit_minutes' => 15,
                    'attempts_allowed' => 1,
                    'total_points' => 10.00,
                    'randomize_questions' => false,
                    'show_results_immediately' => true,
                ]
            );

            $quiz->questions()->delete();

            for ($q = 1; $q <= 10; $q++) {
                $options = ["Option A (Correct)", "Option B", "Option C", "Option D"];
                shuffle($options);
                QuizQuestion::create([
                    'quiz_id' => $quiz->quiz_id,
                    'sort_order' => $q,
                    'type' => 'multiple_choice',
                    'prompt' => "Quiz $i, Question $q: Which of the following best describes the core computing concept discussed in Lesson $q?",
                    'points' => 1,
                    'options' => $options,
                    'answer_key' => ["Option A (Correct)"],
                    'is_required' => true,
                ]);
            }
        }

        // Seed 3 Exams (each with 20 questions)
        for ($i = 1; $i <= 3; $i++) {
            $term = $terms[$i - 1];
            $exam = Quiz::updateOrCreate(
                [
                    'section_id' => $sectionId,
                    'course_id' => $courseId,
                    'quiz_no' => $i + 3,
                    'type' => 'exam',
                ],
                [
                    'instructor_id' => $instructorId,
                    'term' => $term,
                    'show_results_after_days' => 1,
                    'title' => "Exam $i: " . $this->getExamTitle($i),
                    'description' => "Term exam covering comprehensive modules.",
                    'instructions' => "<p>You have 60 minutes. Attempt allowed: 1.</p>",
                    'status' => 'published',
                    'opens_at' => now()->toDateTimeString(),
                    'closes_at' => now()->addDays(7)->toDateTimeString(),
                    'time_limit_minutes' => 60,
                    'attempts_allowed' => 1,
                    'total_points' => 20.00,
                    'randomize_questions' => false,
                    'show_results_immediately' => true,
                ]
            );

            $exam->questions()->delete();

            for ($q = 1; $q <= 20; $q++) {
                $options = ["Correct Option A", "Incorrect Option B", "Incorrect Option C", "Incorrect Option D"];
                shuffle($options);
                QuizQuestion::create([
                    'quiz_id' => $exam->quiz_id,
                    'sort_order' => $q,
                    'type' => 'multiple_choice',
                    'prompt' => "Exam $i, Question $q: Select the most accurate statement regarding system design and software architecture principles under topic $q.",
                    'points' => 1,
                    'options' => $options,
                    'answer_key' => ["Correct Option A"],
                    'is_required' => true,
                ]);
            }
        }
    }

    private function getLessonTitle(int $no): string
    {
        $titles = [
            1 => "Overview of Computing Systems",
            2 => "History of Computing and Evolution of Digital Age",
            3 => "Computer Hardware Components and Organization",
            4 => "Understanding Operating Systems",
            5 => "Data Representation and Number Systems",
            6 => "Introduction to Computer Networking",
            7 => "The Internet, Web Development, and Web Technologies",
            8 => "Information Security and Privacy Basics",
            9 => "Introduction to Software Development and Algorithms",
            10 => "Future Trends: Artificial Intelligence, Cloud, and Beyond",
        ];
        return $titles[$no] ?? "General Topic $no";
    }

    private function getActivityTitle(int $no): string
    {
        $titles = [
            1 => "Identifying PC Components",
            2 => "Linux Command Line Basics",
            3 => "IP Addressing & Subnetting Practice",
        ];
        return $titles[$no] ?? "Activity Sheet $no";
    }

    private function getPerformanceTaskTitle(int $no): string
    {
        $titles = [
            1 => "PC Troubleshooting and Maintenance Manual",
            2 => "OS Virtualization and Setup Lab",
            3 => "Local Area Network Simulation Project",
        ];
        return $titles[$no] ?? "Task Deliverable $no";
    }

    private function getQuizTitle(int $no): string
    {
        $titles = [
            1 => "Hardware & Operating Systems Quiz",
            2 => "Data Logic & Subnetting Quiz",
            3 => "Software Architecture Quiz",
        ];
        return $titles[$no] ?? "Quiz Assessment $no";
    }

    private function getExamTitle(int $no): string
    {
        $titles = [
            1 => "Preliminaries Term Exam",
            2 => "Midterm Comprehensive Exam",
            3 => "Semi-finals Theory Exam",
        ];
        return $titles[$no] ?? "Term Exam $no";
    }
}
