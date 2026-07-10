<?php

namespace App\Actions;

use App\Models\Section;
use App\Models\Course;
use App\Models\Subject;
use App\Models\Instructor;
use Illuminate\Support\Facades\DB;

class CreateSection
{
    public function create(array $payload): Section
    {
        return $this->createMany([$payload])[0];
    }

    public function createMany(array $payloads): array
    {
        if (empty($payloads)) {
            return [];
        }

        return DB::transaction(function () use ($payloads) {
            $created = [];

            foreach ($payloads as $payload) {
                $sectionPayload = $payload['section'];

                // Check if section code already exists under this course & subject
                $section = Section::where('course_id', $sectionPayload['course_id'])
                    ->where('subject_id', $sectionPayload['subject_id'])
                    ->where('code', $sectionPayload['code'])
                    ->first();

                if (!$section) {
                    $section = Section::create($sectionPayload);
                } else {
                    $section->update($sectionPayload);
                }

                $created[] = $section;
            }

            return $created;
        });
    }
}
