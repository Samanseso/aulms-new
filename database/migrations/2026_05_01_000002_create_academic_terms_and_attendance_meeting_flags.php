<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('academic_terms')) {
            Schema::create('academic_terms', function (Blueprint $table) {
                $table->increments('academic_term_id');
                $table->unsignedInteger('school_year_id');
                $table->string('code', 30);
                $table->string('name');
                $table->date('starts_on');
                $table->date('ends_on');
                $table->boolean('is_active')->default(true);
                $table->timestamps();

                $table->unique(['school_year_id', 'code']);
                $table->foreign('school_year_id')
                    ->references('school_year_id')
                    ->on('school_year')
                    ->cascadeOnUpdate()
                    ->cascadeOnDelete();
            });
        }

        Schema::table('attendances', function (Blueprint $table) {
            if (! Schema::hasColumn('attendances', 'academic_term_id')) {
                $table->unsignedInteger('academic_term_id')->nullable()->after('subject_id');
                $table->foreign('academic_term_id')
                    ->references('academic_term_id')
                    ->on('academic_terms')
                    ->cascadeOnUpdate()
                    ->nullOnDelete();
            }

            if (! Schema::hasColumn('attendances', 'meeting_ends_at')) {
                $table->dateTime('meeting_ends_at')->nullable()->after('meeting_at');
            }

            if (! Schema::hasColumn('attendances', 'class_status')) {
                $table->string('class_status', 50)->default('scheduled')->after('status');
            }

            if (! Schema::hasColumn('attendances', 'no_class_reason')) {
                $table->text('no_class_reason')->nullable()->after('class_status');
            }

            if (! Schema::hasColumn('attendances', 'no_class_flagged_at')) {
                $table->dateTime('no_class_flagged_at')->nullable()->after('no_class_reason');
            }
        });

        DB::table('school_year')->updateOrInsert(
            ['start_year' => 2026, 'end_year' => 2027],
            [
                'is_active' => true,
                'updated_at' => now(),
                'created_at' => now(),
            ]
        );

        $schoolYearId = DB::table('school_year')
            ->where('start_year', 2026)
            ->where('end_year', 2027)
            ->value('school_year_id');

        foreach ($this->sampleTerms() as $term) {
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
    }

    public function down(): void
    {
        if (Schema::hasTable('attendances')) {
            Schema::table('attendances', function (Blueprint $table) {
                if (Schema::hasColumn('attendances', 'academic_term_id')) {
                    $table->dropForeign(['academic_term_id']);
                    $table->dropColumn('academic_term_id');
                }

                foreach (['meeting_ends_at', 'class_status', 'no_class_reason', 'no_class_flagged_at'] as $column) {
                    if (Schema::hasColumn('attendances', $column)) {
                        $table->dropColumn($column);
                    }
                }
            });
        }

        Schema::dropIfExists('academic_terms');
    }

    private function sampleTerms(): array
    {
        return [
            [
                'code' => 'first',
                'name' => 'First Semester',
                'starts_on' => '2026-08-03',
                'ends_on' => '2026-12-18',
            ],
            [
                'code' => 'second',
                'name' => 'Second Semester',
                'starts_on' => '2027-01-11',
                'ends_on' => '2027-05-21',
            ],
            [
                'code' => 'summer',
                'name' => 'Summer',
                'starts_on' => '2027-06-07',
                'ends_on' => '2027-07-16',
            ],
        ];
    }
};
