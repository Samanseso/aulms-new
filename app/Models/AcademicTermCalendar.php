<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AcademicTermCalendar extends Model
{
    protected $table = 'academic_terms_calendar';
    protected $primaryKey = 'academic_term_calendar_id';
    protected $keyType = 'int';
    public $incrementing = true;

    protected $fillable = [
        'academic_term_id',
        'term',
        'starts_on',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'academic_term_id' => 'integer',
            'starts_on' => 'date',
            'sort_order' => 'integer',
        ];
    }

    public function academicTerm(): BelongsTo
    {
        return $this->belongsTo(AcademicTerm::class, 'academic_term_id', 'academic_term_id');
    }
}
