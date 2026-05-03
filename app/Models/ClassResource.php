<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class ClassResource extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'class_resources';
    protected $primaryKey = 'class_resource_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'section_id',
        'subject_id',
        'instructor_id',
        'term',
        'resource_no',
        'title',
        'resource_type',
        'description',
        'url',
        'original_name',
        'published_at',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'section_id' => 'integer',
            'subject_id' => 'integer',
            'instructor_id' => 'integer',
            'resource_no' => 'integer',
            'published_at' => 'datetime',
        ];
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class, 'section_id', 'section_id');
    }

    public function subject(): BelongsTo
    {
        return $this->belongsTo(Subject::class, 'subject_id', 'subject_id');
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }
}
