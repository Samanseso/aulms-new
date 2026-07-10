<?php

namespace App\Actions;

use App\Models\Instructor;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class CreateInstructor
{
    public function create(array $payload): Instructor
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
                $instructorPayload = $payload['instructor'];

                // Check if user already exists
                $user = User::where('email', $userPayload['email'])->first();
                if (!$user) {
                    $password = Str::lower($instructorPayload['last_name']) . date('Y');
                    $user = User::create([
                        'name' => $userPayload['name'],
                        'email' => $userPayload['email'],
                        'password' => Hash::make($password),
                        'role' => $userPayload['role'] ?? 'instructor',
                        'status' => $userPayload['status'] ?? 'active',
                    ]);
                }

                // Check if instructor profile already exists
                $instructor = Instructor::where('email', $instructorPayload['email'])->first();
                if (!$instructor) {
                    $instructor = Instructor::create(array_merge($instructorPayload, [
                        'user_id' => $user->user_id,
                    ]));
                }

                $created[] = $instructor;
            }

            return $created;
        });
    }
}
