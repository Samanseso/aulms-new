<?php

namespace App\Actions;

use App\Models\Student;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class CreateStudent
{
    public function create(array $payload): Student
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
                $userPayload = $payload['user'];
                $studentPayload = $payload['student'];

                // Check if user already exists
                $user = User::where('email', $userPayload['email'])->first();
                if (!$user) {
                    $password = Str::lower($studentPayload['last_name']) . date('Y');
                    $user = User::create([
                        'name' => $userPayload['name'],
                        'email' => $userPayload['email'],
                        'password' => Hash::make($password),
                        'role' => $userPayload['role'] ?? 'student',
                        'status' => $userPayload['status'] ?? 'active',
                    ]);
                }

                // Check if student profile already exists or student number is already used
                $student = Student::where('student_number', $studentPayload['student_number'])
                    ->orWhere('email', $studentPayload['email'])
                    ->first();

                if (!$student) {
                    $student = Student::create(array_merge($studentPayload, [
                        'user_id' => $user->user_id,
                    ]));
                }

                $created[] = $student;
            }

            return $created;
        });
    }
}
