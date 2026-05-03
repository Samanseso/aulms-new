<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $this->createAcademicTermsCalendarTable();
        Schema::dropIfExists('academic_calendar_events');

        $schoolYearId = $this->schoolYearId();

        foreach ($this->terms() as $term) {
            DB::table('academic_terms')->updateOrInsert(
                [
                    'school_year_id' => $schoolYearId,
                    'code' => $term['code'],
                ],
                [
                    'name' => $term['name'],
                    'starts_on' => $term['starts_on'],
                    'ends_on' => $term['ends_on'],
                    'is_active' => true,
                    'updated_at' => now(),
                    'created_at' => now(),
                ]
            );
        }

        $this->seedAcademicTermsCalendar($schoolYearId);
    }

    public function down(): void
    {
        Schema::dropIfExists('academic_terms_calendar');
    }

    private function createAcademicTermsCalendarTable(): void
    {
        if (Schema::hasTable('academic_terms_calendar')) {
            return;
        }

        Schema::create('academic_terms_calendar', function (Blueprint $table) {
            $table->increments('academic_term_calendar_id');
            $table->unsignedInteger('academic_term_id');
            $table->string('term', 50);
            $table->date('starts_on');
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->timestamps();

            $table->unique(['academic_term_id', 'term'], 'academic_terms_calendar_term_unique');
            $table->index(['academic_term_id', 'starts_on'], 'academic_terms_calendar_starts_index');
            $table->foreign('academic_term_id')
                ->references('academic_term_id')
                ->on('academic_terms')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();
        });
    }

    private function schoolYearId(): int
    {
        $schoolYearId = DB::table('school_year')
            ->where('start_year', 2026)
            ->where('end_year', 2027)
            ->value('school_year_id');

        if ($schoolYearId) {
            return (int) $schoolYearId;
        }

        return (int) DB::table('school_year')->insertGetId([
            'start_year' => 2026,
            'end_year' => 2027,
            'is_active' => true,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }

    private function seedAcademicTermsCalendar(int $schoolYearId): void
    {
        $termIds = DB::table('academic_terms')
            ->where('school_year_id', $schoolYearId)
            ->pluck('academic_term_id', 'code');

        foreach ($this->termStarts() as $code => $starts) {
            $academicTermId = $termIds[$code] ?? null;

            if (! $academicTermId) {
                continue;
            }

            foreach ($starts as $index => $start) {
                DB::table('academic_terms_calendar')->updateOrInsert(
                    [
                        'academic_term_id' => $academicTermId,
                        'term' => $start['term'],
                    ],
                    [
                        'starts_on' => $start['starts_on'],
                        'sort_order' => $index + 1,
                        'updated_at' => now(),
                        'created_at' => now(),
                    ]
                );
            }
        }
    }

    private function terms(): array
    {
        return [
            [
                'code' => 'first',
                'name' => 'First Semester',
                'starts_on' => '2026-08-03',
                'ends_on' => '2026-12-20',
            ],
            [
                'code' => 'second',
                'name' => 'Second Semester',
                'starts_on' => '2027-01-11',
                'ends_on' => '2027-05-23',
            ],
            [
                'code' => 'summer',
                'name' => 'Summer',
                'starts_on' => '2027-06-07',
                'ends_on' => '2027-07-19',
            ],
        ];
    }

    private function termStarts(): array
    {
        return [
            'first' => [
                ['term' => 'Preliminaries', 'starts_on' => '2026-08-03'],
                ['term' => 'Midterm', 'starts_on' => '2026-09-14'],
                ['term' => 'Semi-finals', 'starts_on' => '2026-10-26'],
                ['term' => 'Finals', 'starts_on' => '2026-11-23'],
            ],
            'second' => [
                ['term' => 'Preliminaries', 'starts_on' => '2027-01-11'],
                ['term' => 'Midterm', 'starts_on' => '2027-02-22'],
                ['term' => 'Semi-finals', 'starts_on' => '2027-03-29'],
                ['term' => 'Finals', 'starts_on' => '2027-04-26'],
            ],
            'summer' => [
                ['term' => 'Preliminaries', 'starts_on' => '2027-06-07'],
                ['term' => 'Midterm', 'starts_on' => '2027-06-28'],
                ['term' => 'Semi-finals', 'starts_on' => '2027-07-01'],
                ['term' => 'Finals', 'starts_on' => '2027-07-14'],
            ],
        ];
    }
};
