<?php

namespace App\Actions;

use App\Models\Course;
use Illuminate\Support\Facades\DB;

class CreateCourse
{
    public function create(array $payload): Course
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
                $coursePayload = $payload['course'];

                // Check if course already exists by code
                $course = Course::where('code', $coursePayload['code'])->first();
                if (!$course) {
                    $course = Course::create($coursePayload);
                }

                $created[] = $course;
            }

            return $created;
        });
    }
}
