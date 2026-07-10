<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Subject;

class SubjectSeeder extends Seeder
{
    public function run(): void
    {
        $subjects = [
            ['semester' => 1, 'code' => 'ITC 110', 'name' => 'Introduction to Computing', 'units' => 3],
            ['semester' => 1, 'code' => 'ITC 111', 'name' => 'Computer Programming 1', 'units' => 3],
            ['semester' => 1, 'code' => 'ITC 112', 'name' => 'Intro to Graphics and Design', 'units' => 3],
            ['semester' => 1, 'code' => 'GCAS 05', 'name' => 'Mathematics in the Modern World', 'units' => 3],
            ['semester' => 1, 'code' => 'GCAS 06', 'name' => 'Purposive Communication', 'units' => 3],
            ['semester' => 1, 'code' => 'GCAS 07', 'name' => 'Science, Technology and Society', 'units' => 3],
            ['semester' => 1, 'code' => 'GCAS 15', 'name' => 'PE 1 – Movement Enhancement', 'units' => 2],
            ['semester' => 1, 'code' => 'GCAS 19', 'name' => 'NSTP 1', 'units' => 3],
            ['semester' => 2, 'code' => 'ITC 120', 'name' => 'Computer Programming 2', 'units' => 3],
            ['semester' => 2, 'code' => 'ITC 121', 'name' => 'Operating Systems', 'units' => 3],
            ['semester' => 2, 'code' => 'ITC 122', 'name' => 'Intro to Web Design', 'units' => 3],
            ['semester' => 2, 'code' => 'GCAS 01', 'name' => 'Art Appreciation', 'units' => 3],
            ['semester' => 2, 'code' => 'GCAS 02', 'name' => 'Ethics', 'units' => 3],
            ['semester' => 2, 'code' => 'GCAS 04', 'name' => 'Readings in Philippine History', 'units' => 3],
            ['semester' => 2, 'code' => 'GCAS 08', 'name' => 'Understanding the Self', 'units' => 3],
            ['semester' => 2, 'code' => 'GCAS 16', 'name' => 'PE 2 – Fitness Exercises', 'units' => 2],
            ['semester' => 2, 'code' => 'GCAS 20', 'name' => 'NSTP 2', 'units' => 3],
            ['semester' => 1, 'code' => 'ITC 123', 'name' => "Applications Dev't and Emerging Tech.", 'units' => 3],
            ['semester' => 1, 'code' => 'ITC 124', 'name' => 'Fundamentals of Database Systems', 'units' => 3],
            ['semester' => 1, 'code' => 'ITC 125', 'name' => 'Data Structures and Algorithms', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 210', 'name' => 'Discrete Structures 1', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 211', 'name' => 'Object-Oriented Programming', 'units' => 3],
            ['semester' => 1, 'code' => 'STAT 01C', 'name' => 'Probability and Statistics', 'units' => 3],
            ['semester' => 1, 'code' => 'GCAS 03', 'name' => 'Contemporary World', 'units' => 3],
            ['semester' => 1, 'code' => 'GCAS 17', 'name' => 'PE 3 – Dance/Swimming', 'units' => 2],
            ['semester' => 2, 'code' => 'ITC 126', 'name' => 'Information Management', 'units' => 3],
            ['semester' => 2, 'code' => 'ITC 127', 'name' => 'Advanced Database Systems', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 221', 'name' => 'Digital Design and Electronics', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 222', 'name' => 'Computer Architecture', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 223', 'name' => 'Discrete Structures 2', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 224', 'name' => 'Networks and Communication', 'units' => 3],
            ['semester' => 2, 'code' => 'GCAS 18', 'name' => 'PE 4 – Team Sports', 'units' => 2],
            ['semester' => 2, 'code' => 'GCAS 14', 'name' => 'World Literature', 'units' => 3],
            ['semester' => 1, 'code' => 'ITC 129', 'name' => 'Computer Org (w/ Assembly Lang.)', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 310', 'name' => 'Software Engineering 1', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 311', 'name' => 'Computer Programming 3', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 312', 'name' => 'Algorithms and Complexity', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 313', 'name' => 'Elective 1', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 314', 'name' => 'Linear Algebra', 'units' => 3],
            ['semester' => 1, 'code' => 'GCAS 09', 'name' => 'Rizal', 'units' => 3],
            ['semester' => 2, 'code' => 'ITC 130', 'name' => 'Computer Accounting (w/ SAP)', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 320', 'name' => 'Software Engineering 2', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 321', 'name' => 'Programming Languages', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 322', 'name' => 'Elective 2', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 323', 'name' => 'Math Analysis', 'units' => 5],
            ['semester' => 2, 'code' => 'GCAS 11', 'name' => 'Filipino 2 - Panitikan', 'units' => 3],
            ['semester' => 2, 'code' => 'GCAS IR', 'name' => 'Community Development', 'units' => 3],
            ['semester' => 3, 'code' => 'CS 330', 'name' => 'Computer Practicum (486 hours)', 'units' => 6],
            ['semester' => 1, 'code' => 'ITC 128', 'name' => 'Social Issues and Professional Practice', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 411', 'name' => 'Thesis 1', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 412', 'name' => 'Elective 3', 'units' => 3],
            ['semester' => 1, 'code' => 'CS 413', 'name' => 'Automata Theory & Formal Languages', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 420', 'name' => 'Information Assurance and Security', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 421', 'name' => 'Thesis 2', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 422', 'name' => 'Human Computer Interaction', 'units' => 3],
            ['semester' => 2, 'code' => 'CS 423', 'name' => 'Elective 4', 'units' => 3],
        ];

        foreach ($subjects as $subject) {
            Subject::updateOrCreate(
                [
                    'course_id' => 1,
                    'code' => $subject['code'],
                ],
                [
                    'name' => $subject['name'],
                    'semester' => $subject['semester'],
                    'units' => $subject['units'],
                ]
            );
        }
    }
}
