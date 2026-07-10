<?php

namespace App\Actions;

use App\Models\Subject;
use Illuminate\Support\Facades\DB;

class CreateSubject
{
    public function create(array $payload): Subject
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
                $subjectPayload = $payload['subject'];

                // Check if subject code already exists under this course
                $subject = Subject::where('course_id', $subjectPayload['course_id'])
                    ->where('code', $subjectPayload['code'])
                    ->first();

                if (!$subject) {
                    $subject = Subject::create($subjectPayload);
                }

                $created[] = $subject;
            }

            return $created;
        });
    }
}
