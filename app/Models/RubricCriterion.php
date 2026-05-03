<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class RubricCriterion extends Model
{
    use HasFactory;

    protected $table = 'rubric_criteria';
    protected $primaryKey = 'rubric_criterion_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'rubric_id',
        'title',
        'description',
        'weight',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'weight' => 'decimal:2',
            'sort_order' => 'integer',
        ];
    }

    public function rubric(): BelongsTo
    {
        return $this->belongsTo(Rubric::class, 'rubric_id', 'rubric_id');
    }

    public function ratings(): HasMany
    {
        return $this->hasMany(RubricRating::class, 'rubric_criterion_id', 'rubric_criterion_id')->orderBy('sort_order');
    }
}
