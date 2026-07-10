<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;

use Laravel\Scout\Searchable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, Searchable, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */

    protected $table = 'users';
    protected $primaryKey = 'user_id';

    protected $fillable = [
        'name',
        'email',
        'avatar',
        'role',
        'status',
        'password',
        'email_verified_at',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    protected function avatar(): \Illuminate\Database\Eloquent\Casts\Attribute
    {
        return \Illuminate\Database\Eloquent\Casts\Attribute::make(
            get: fn (?string $value) => $value
                ? (str_starts_with($value, 'http') ? $value : '/storage/' . $value)
                : null
        );
    }

    public function toSearchableArray(): array
    {
        return [
            'user_id' => $this->user_id,
            'name' => $this->name,
            'email' => $this->email,
            'status' => $this->status,
        ];
    }

    public function studentProfile(): HasOne
    {
        return $this->hasOne(Student::class, 'user_id', 'user_id');
    }

    public function instructorProfile(): HasOne
    {
        return $this->hasOne(Instructor::class, 'user_id', 'user_id');
    }

    public function resolvedInstructorProfile(): ?Instructor
    {
        if (!$this->getKey()) {
            return null;
        }

        // Resolve by user_id first (authoritative FK), then fall back to email
        $profile = Instructor::query()
            ->where('user_id', $this->getKey())
            ->first();

        if (!$profile) {
            $profile = Instructor::query()
                ->where('email', $this->email)
                ->first();
        }

        if ($profile) {
            $this->setRelation('instructorProfile', $profile);
        }

        return $profile;
    }

    public function resolvedInstructorId(): ?int
    {
        return $this->resolvedInstructorProfile()?->instructor_id;
    }

    public function resolvedStudentProfile(): ?Student
    {
        if (!$this->getKey()) {
            return null;
        }

        $profile = Student::query()
            ->where('user_id', $this->getKey())
            ->first();

        if (!$profile) {
            $profile = Student::query()
                ->where('email', $this->email)
                ->first();
        }

        if ($profile) {
            $this->setRelation('studentProfile', $profile);
        }

        return $profile;
    }

    public function resolvedStudentId(): ?int
    {
        return $this->resolvedStudentProfile()?->student_id;
    }

    public function hasRole(string|array $roles): bool
    {
        $currentRole = Str::lower((string) $this->role);

        foreach ((array) $roles as $role) {
            if ($currentRole === Str::lower($role)) {
                return true;
            }
        }

        return false;
    }

    public function isAdministrator(): bool
    {
        return $this->hasRole('administrator');
    }

    public function isInstructor(): bool
    {
        return $this->hasRole('instructor');
    }

    public function isStudent(): bool
    {
        return $this->hasRole('student');
    }

}
