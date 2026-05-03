<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RubricRating extends Model
{
    use HasFactory;

    protected $table = 'rubric_ratings';
    protected $primaryKey = 'rubric_rating_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'rubric_criterion_id',
        'label',
        'score',
        'description',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'score' => 'integer',
            'sort_order' => 'integer',
        ];
    }

    public function criterion(): BelongsTo
    {
        return $this->belongsTo(RubricCriterion::class, 'rubric_criterion_id', 'rubric_criterion_id');
    }
}
