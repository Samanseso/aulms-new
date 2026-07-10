<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\Subject;

class SectionSeeder extends Seeder
{
    public function run(): void
    {
        $subjects = Subject::where('course_id', 1)->get();

        foreach ($subjects as $index => $subject) {
            $isMajor = preg_match('/^(CS|ITC)/i', $subject->code);
            if ($isMajor) {
                $code = "BSCS 1A - {$subject->code}";
            } else {
                $code = "{$subject->code} A";
            }

            // Other fields: do them yourself
            $schedules = [['MON'], ['TUE'], ['WED'], ['THU'], ['FRI']];
            $days = $schedules[$index % count($schedules)];
            $startsAt = '08:00:00';
            $endsAt = '10:00:00';
            $meetingUrl = 'https://meet.aulms.test/' . strtolower(str_replace([' ', '-'], '', $code));

            DB::table('sections')->updateOrInsert(
                [
                    'code' => $code,
                ],
                [
                    'course_id' => 1,
                    'subject_id' => $subject->subject_id,
                    'instructor_id' => null,
                    'school_year_id' => 1,
                    'schedule' => json_encode($days),
                    'meeting_url' => $meetingUrl,
                    'meeting_starts_at' => $startsAt,
                    'meeting_ends_at' => $endsAt,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]
            );
        }
    }
}
