<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class AcademicDemoSeeder extends Seeder
{
    private const CURRICULUM_COURSES = [
        'BSCS' => 'Bachelor of Science in Computer Science',
        'BSIT' => 'Bachelor of Science in Information Technology',
    ];

    private const CURRICULUM_SUBJECTS = [
        ['year' => 1, 'semester' => 1, 'code' => 'ITC 110', 'name' => 'Introduction to Computing', 'units' => 3.0],
        ['year' => 1, 'semester' => 1, 'code' => 'ITC 111', 'name' => 'Computer Programming 1', 'units' => 3.0],
        ['year' => 1, 'semester' => 1, 'code' => 'ITC 112', 'name' => 'Intro to Graphics and Design', 'units' => 3.0],
        ['year' => 1, 'semester' => 1, 'code' => 'GCAS 05', 'name' => 'Mathematics in the Modern World', 'units' => 3.0],
        ['year' => 1, 'semester' => 1, 'code' => 'GCAS 06', 'name' => 'Purposive Communication', 'units' => 3.0],
        ['year' => 1, 'semester' => 1, 'code' => 'GCAS 07', 'name' => 'Science, Technology and Society', 'units' => 3.0],
        ['year' => 1, 'semester' => 1, 'code' => 'GCAS 15', 'name' => 'P.E. 1 Enhancement Movement', 'units' => 2.0],
        ['year' => 1, 'semester' => 1, 'code' => 'GCAS 19', 'name' => 'NSTP 1', 'units' => 3.0],
        ['year' => 1, 'semester' => 2, 'code' => 'ITC 120', 'name' => 'Computer Programming 2', 'units' => 3.0],
        ['year' => 1, 'semester' => 2, 'code' => 'ITC 121', 'name' => 'Operating Systems', 'units' => 3.0],
        ['year' => 1, 'semester' => 2, 'code' => 'ITC 122', 'name' => 'Intro to Web Design', 'units' => 3.0],
        ['year' => 1, 'semester' => 2, 'code' => 'IT 121N', 'name' => 'Fundamentals of Information Mgt.', 'units' => 3.0],
        ['year' => 1, 'semester' => 2, 'code' => 'GCAS 01', 'name' => 'Art Appreciation', 'units' => 3.0],
        ['year' => 1, 'semester' => 2, 'code' => 'GCAS 02', 'name' => 'Ethics', 'units' => 3.0],
        ['year' => 1, 'semester' => 2, 'code' => 'GCAS 16', 'name' => 'P.E. 2 Fitness Exercises', 'units' => 2.0],
        ['year' => 1, 'semester' => 2, 'code' => 'GCAS 20', 'name' => 'NSTP 2', 'units' => 3.0],

        ['year' => 2, 'semester' => 1, 'code' => 'ITC 124', 'name' => 'Fundamentals of Database Systems', 'units' => 3.0],
        ['year' => 2, 'semester' => 1, 'code' => 'ITC 125', 'name' => 'Data Structures & Algorithms', 'units' => 3.0],
        ['year' => 2, 'semester' => 1, 'code' => 'IT 210', 'name' => 'Discrete Structures', 'units' => 3.0],
        ['year' => 2, 'semester' => 1, 'code' => 'IT 211N', 'name' => 'Data Communications & Networking 1', 'units' => 3.0],
        ['year' => 2, 'semester' => 1, 'code' => 'IT 212N', 'name' => 'Integrative Programming & Tech. 1', 'units' => 3.0],
        ['year' => 2, 'semester' => 1, 'code' => 'GCAS 08', 'name' => 'Understanding the Self', 'units' => 3.0],
        ['year' => 2, 'semester' => 1, 'code' => 'GCAS 04', 'name' => 'Readings in Philippine History', 'units' => 3.0],
        ['year' => 2, 'semester' => 1, 'code' => 'GCAS 17', 'name' => 'P.E. 3 Dance / Swimming', 'units' => 2.0],
        ['year' => 2, 'semester' => 2, 'code' => 'ITC 127', 'name' => 'Advanced Database Systems', 'units' => 3.0],
        ['year' => 2, 'semester' => 2, 'code' => 'IT 221N', 'name' => 'Data Communications & Networking 2', 'units' => 3.0],
        ['year' => 2, 'semester' => 2, 'code' => 'IT 222N', 'name' => 'Human Computer Interaction 1', 'units' => 3.0],
        ['year' => 2, 'semester' => 2, 'code' => 'IT 223N', 'name' => 'Quantitative Methods', 'units' => 3.0],
        ['year' => 2, 'semester' => 2, 'code' => 'IT 224N', 'name' => 'Event-Driven Programming', 'units' => 3.0],
        ['year' => 2, 'semester' => 2, 'code' => 'GCAS Elec 1', 'name' => 'Gen. Ed. Elective 1', 'units' => 3.0],
        ['year' => 2, 'semester' => 2, 'code' => 'GCAS 12-1', 'name' => 'Panitikan', 'units' => 3.0],
        ['year' => 2, 'semester' => 2, 'code' => 'GCAS 18', 'name' => 'P.E. 4 Individual/Dual/Team Sports', 'units' => 2.0],

        ['year' => 3, 'semester' => 1, 'code' => 'ITC 123', 'name' => "Applications Dev't and Emerging Tech.", 'units' => 3.0],
        ['year' => 3, 'semester' => 1, 'code' => 'IT 313', 'name' => 'System Integration & Architecture 1', 'units' => 3.0],
        ['year' => 3, 'semester' => 1, 'code' => 'Prof. Elec 1', 'name' => 'Prof. Course Elective 1', 'units' => 3.0],
        ['year' => 3, 'semester' => 1, 'code' => 'IT31CS1 / IT31WM1', 'name' => 'Prof. Course Specialization 1', 'units' => 3.0],
        ['year' => 3, 'semester' => 1, 'code' => 'GCAS 09', 'name' => 'Rizal', 'units' => 3.0],
        ['year' => 3, 'semester' => 1, 'code' => 'GCAS 12-2', 'name' => 'Retorika', 'units' => 3.0],
        ['year' => 3, 'semester' => 2, 'code' => 'ITC 130', 'name' => 'Computer Accounting (w/ SAP)', 'units' => 3.0],
        ['year' => 3, 'semester' => 2, 'code' => 'ITC 126', 'name' => 'Social Issues & Professional Practice', 'units' => 3.0],
        ['year' => 3, 'semester' => 2, 'code' => 'Prof. Elec 2', 'name' => 'Prof. Course Elective 2', 'units' => 3.0],
        ['year' => 3, 'semester' => 2, 'code' => 'IT32CS2 / IT32WM2', 'name' => 'Prof. Course Specialization 2', 'units' => 3.0],
        ['year' => 3, 'semester' => 2, 'code' => 'GCAS Elec 2', 'name' => 'Gen. Ed. Elective 2', 'units' => 3.0],
        ['year' => 3, 'semester' => 2, 'code' => 'GCAS IR', 'name' => 'Community Development', 'units' => 3.0],
        ['year' => 3, 'semester' => 3, 'code' => 'IT 410', 'name' => 'Capstone Project & Research 1', 'units' => 3.0],
        ['year' => 3, 'semester' => 3, 'code' => 'IT 413', 'name' => 'Information Assurance & Security 1', 'units' => 3.0],
        ['year' => 3, 'semester' => 3, 'code' => 'Prof. Elec 3', 'name' => 'Prof. Course Elective 3', 'units' => 3.0],

        ['year' => 4, 'semester' => 1, 'code' => 'IT 420', 'name' => 'Capstone Project and Research 2', 'units' => 3.0],
        ['year' => 4, 'semester' => 1, 'code' => 'IT 423', 'name' => 'Information Assurance & Security 2', 'units' => 3.0],
        ['year' => 4, 'semester' => 1, 'code' => 'IT41CS3 / IT41WM3', 'name' => 'Prof. Course Specialization 3', 'units' => 3.0],
        ['year' => 4, 'semester' => 1, 'code' => 'IT42CS4 / IT42WM4', 'name' => 'Prof. Course Specialization 4', 'units' => 3.0],
        ['year' => 4, 'semester' => 1, 'code' => 'Prof. Elec 4', 'name' => 'Prof. Course Elective 4', 'units' => 3.0],
        ['year' => 4, 'semester' => 1, 'code' => 'IT 421', 'name' => 'Systems Admin. & Maintenance', 'units' => 3.0],
        ['year' => 4, 'semester' => 2, 'code' => 'IT 330', 'name' => 'Practicum / OJT (486 hours)', 'units' => 6.0],
        ['year' => 4, 'semester' => 2, 'code' => 'GCAS 03', 'name' => 'Contemporary World', 'units' => 3.0],
        ['year' => 4, 'semester' => 2, 'code' => 'GCAS Elec 3', 'name' => 'Gen. Ed. Elective 3', 'units' => 3.0],
    ];

    public function run(): void
    {
        DB::transaction(function () {
            $branchId = $this->firstOrCreateId('branches', 'branch_id', [
                'name' => 'Andres Bonifacio Campus',
            ], [
                'address' => 'Andres Bonifacio Campus',
                'contact' => 'demo@aulms.test',
            ]);

            $departmentId = $this->firstOrCreateId('departments', 'department_id', [
                'branch_id' => $branchId,
                'name' => 'Computer Studies',
            ], [
                'description' => 'Demo department for LMS testing.',
            ]);

            $instructorId = $this->firstInstructorId($branchId, $departmentId);
            $courseIds = [];
            $sectionIds = [];

            foreach (self::CURRICULUM_COURSES as $courseCode => $courseName) {
                $courseId = $this->firstOrCreateId('courses', 'course_id', [
                    'code' => $courseCode,
                ], [
                    'branch_id' => $branchId,
                    'department_id' => $departmentId,
                    'name' => $courseName,
                ]);

                $courseIds[$courseCode] = $courseId;
                $subjects = $this->seedSubjects($courseId);
                $sectionIds = [
                    ...$sectionIds,
                    ...$this->seedSections($courseId, $courseCode, $subjects, $instructorId),
                ];
            }

            $studentIds = $this->seedStudents($branchId, $courseIds['BSCS']);

            $this->seedEnrollments($sectionIds, $studentIds);
        });
    }

    private function seedSubjects(int $courseId): array
    {
        $subjects = [];

        foreach (self::CURRICULUM_SUBJECTS as $subject) {
            $subjects[] = [
                'id' => $this->upsertAndGetId('subjects', 'subject_id', [
                    'course_id' => $courseId,
                    'code' => $subject['code'],
                ], [
                    'name' => $subject['name'],
                    'semester' => $subject['semester'],
                    'units' => $subject['units'],
                ]),
                'year' => $subject['year'],
            ];
        }

        return $subjects;
    }

    private function seedSections(int $courseId, string $courseCode, array $subjects, int $instructorId): array
    {
        $schedules = [
            [['MON'], '08:00:00', '10:00:00'],
            [['MON'], '10:00:00', '12:00:00'],
            [['TUE'], '08:00:00', '10:00:00'],
            [['TUE'], '10:00:00', '12:00:00'],
            [['WED'], '08:00:00', '10:00:00'],
            [['WED'], '10:00:00', '12:00:00'],
            [['THU'], '08:00:00', '10:00:00'],
            [['THU'], '10:00:00', '12:00:00'],
            [['FRI'], '08:00:00', '10:00:00'],
            [['FRI'], '10:00:00', '12:00:00'],
        ];

        $sectionIds = [];
        $yearCounts = [];

        foreach ($subjects as $index => $subject) {
            $year = (int) $subject['year'];
            $yearCounts[$year] = ($yearCounts[$year] ?? 0) + 1;
            $code = sprintf('%s%d%s', $courseCode, $year, $this->sectionLetter($yearCounts[$year]));
            [$days, $startsAt, $endsAt] = $schedules[$index % count($schedules)];

            $sectionIds[] = $this->upsertAndGetId('sections', 'section_id', ['code' => $code], [
                'course_id' => $courseId,
                'subject_id' => $subject['id'],
                'instructor_id' => $instructorId,
                'schedule' => json_encode($days),
                'meeting_url' => sprintf('https://meet.aulms.test/%s', strtolower($code)),
                'meeting_starts_at' => $startsAt,
                'meeting_ends_at' => $endsAt,
            ]);
        }

        return $sectionIds;
    }

    private function firstInstructorId(int $branchId, int $departmentId): int
    {
        $instructorId = DB::table('instructors')
            ->where('branch_id', $branchId)
            ->where('department_id', $departmentId)
            ->orderBy('instructor_id')
            ->value('instructor_id');

        if ($instructorId) {
            return (int) $instructorId;
        }

        $userId = $this->seedUser('demo.instructor@aulms.test', 'Demo Instructor', 'instructor');

        return (int) DB::table('instructors')->insertGetId([
            'first_name' => 'Demo',
            'last_name' => 'Instructor',
            'email' => 'demo.instructor@aulms.test',
            'branch_id' => $branchId,
            'department_id' => $departmentId,
            'user_id' => $userId,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    private function sectionLetter(int $number): string
    {
        $letter = '';

        while ($number > 0) {
            $number--;
            $letter = chr(65 + ($number % 26)).$letter;
            $number = intdiv($number, 26);
        }

        return $letter;
    }

    private function seedStudents(int $branchId, int $courseId): array
    {
        $names = [
            ['Aira', 'Garcia'], ['Brent', 'Mendoza'], ['Camille', 'Ramos'],
            ['Daryl', 'Flores'], ['Elena', 'Torres'], ['Francis', 'Aquino'],
            ['Gian', 'Navarro'], ['Hannah', 'Villanueva'], ['Ivan', 'Castillo'],
            ['Jasmine', 'Morales'], ['Karl', 'Domingo'], ['Lara', 'Fernandez'],
            ['Miguel', 'Rivera'], ['Nina', 'Santiago'], ['Oscar', 'Bautista'],
            ['Paula', 'Reyes'], ['Quentin', 'Lim'], ['Rica', 'Santos'],
            ['Sean', 'Cruz'], ['Talia', 'Delos Santos'], ['Uno', 'Velasco'],
            ['Vera', 'Gutierrez'], ['Warren', 'Lopez'], ['Xandra', 'Mercado'],
            ['Yuri', 'Pascual'], ['Zia', 'Padilla'], ['Andre', 'Valdez'],
            ['Bianca', 'Soriano'], ['Cedric', 'Marquez'], ['Daphne', 'Salazar'],
        ];

        $studentIds = [];

        foreach ($names as $index => [$firstName, $lastName]) {
            $number = $index + 1;
            $email = sprintf('demo.student%02d@aulms.test', $number);
            $userId = $this->seedUser($email, "{$firstName} {$lastName}", 'student');

            $studentIds[] = $this->upsertAndGetId('students', 'student_id', ['email' => $email], [
                'first_name' => $firstName,
                'middle_name' => null,
                'last_name' => $lastName,
                'year_level' => (($index % 4) + 1),
                'user_id' => $userId,
                'student_number' => sprintf('DEMO-2026-%03d', $number),
                'course_id' => $courseId,
                'branch_id' => $branchId,
            ]);
        }

        return $studentIds;
    }

    private function seedEnrollments(array $sectionIds, array $studentIds): void
    {
        if ($sectionIds === [] || $studentIds === []) {
            return;
        }

        DB::table('enrollments')->whereIn('section_id', $sectionIds)->delete();

        foreach ($studentIds as $index => $studentId) {
            DB::table('enrollments')->updateOrInsert([
                'section_id' => $sectionIds[$index % count($sectionIds)],
                'student_id' => $studentId,
            ], [
                'status' => 'enrolled',
                'enrolled_at' => now()->toDateString(),
                'dropped_at' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    private function seedUser(string $email, string $name, string $role): int
    {
        return $this->upsertAndGetId('users', 'user_id', ['email' => $email], [
            'name' => $name,
            'email_verified_at' => now(),
            'role' => $role,
            'status' => 'active',
            'password' => Hash::make('password'),
            'updated_at' => now(),
        ]);
    }

    private function firstOrCreateId(string $table, string $keyColumn, array $where, array $values): int
    {
        $id = DB::table($table)->where($where)->value($keyColumn);

        if ($id) {
            return (int) $id;
        }

        return (int) DB::table($table)->insertGetId([
            ...$where,
            ...$values,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    private function upsertAndGetId(string $table, string $keyColumn, array $where, array $values): int
    {
        $id = DB::table($table)->where($where)->value($keyColumn);

        if ($id) {
            DB::table($table)->where($where)->update([
                ...$values,
                'updated_at' => now(),
            ]);

            return (int) $id;
        }

        return (int) DB::table($table)->insertGetId([
            ...$where,
            ...$values,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
