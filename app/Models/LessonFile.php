<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class LessonFile extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'lesson_files';
    protected $primaryKey = 'lesson_file_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'lesson_id',
        'url',
        'original_name',
        'uploaded_by',
    ];

    protected function casts(): array
    {
        return [
            'lesson_id'   => 'integer',
            'uploaded_by' => 'integer',
        ];
    }

    public function lesson(): BelongsTo
    {
        return $this->belongsTo(Lesson::class, 'lesson_id', 'lesson_id');
    }

    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by', 'user_id');
    }
}
