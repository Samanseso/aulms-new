<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class SchoolYear extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'school_year';
    protected $primaryKey = 'school_year_id';
    protected $keyType = 'int';
    public $incrementing = true;
    public $timestamps = true;

    protected $fillable = [
        'start_year',
        'end_year',
        'is_active',
    ];

    protected $casts = [
        'start_year' => 'integer',
        'end_year' => 'integer',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    public static function activeId(): ?int
    {
        return self::query()->where('is_active', true)->value('school_year_id');
    }

    public function academicTerms(): HasMany
    {
        return $this->hasMany(AcademicTerm::class, 'school_year_id', 'school_year_id');
    }
}
