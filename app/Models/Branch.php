<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Laravel\Scout\Searchable;

class Branch extends Model
{
    use HasFactory, Searchable, SoftDeletes;

    protected $table = 'branches';
    protected $primaryKey = 'branch_id';
    protected $keyType = 'int';
    public $incrementing = true;
    public $timestamps = true;

    protected $fillable = [
        'name',
        'address',
        'contact',
    ];

    public function toSearchableArray(): array
    {
        return [
            'name' => $this->name,
            'address' => $this->address,
            'contact' => $this->contact,
        ];
    }

    /**
     * One branch has many departments.
     */
    public function departments(): HasMany
    {
        return $this->hasMany(Department::class, 'branch_id', 'branch_id');
    }

    /**
     * One branch has many courses.
     */
    public function courses(): HasMany
    {
        return $this->hasMany(Course::class, 'branch_id', 'branch_id');
    }
}
