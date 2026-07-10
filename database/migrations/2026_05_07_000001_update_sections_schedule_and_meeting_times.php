<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private const DAY_ALIASES = [
        'SUNDAY' => 'SUN',
        'SUN' => 'SUN',
        'MONDAY' => 'MON',
        'MON' => 'MON',
        'TUESDAY' => 'TUE',
        'TUES' => 'TUE',
        'TUE' => 'TUE',
        'WEDNESDAY' => 'WED',
        'WED' => 'WED',
        'THURSDAY' => 'THU',
        'THURS' => 'THU',
        'THU' => 'THU',
        'FRIDAY' => 'FRI',
        'FRI' => 'FRI',
        'SATURDAY' => 'SAT',
        'SAT' => 'SAT',
    ];

    public function up(): void
    {
        if (! Schema::hasTable('sections')) {
            return;
        }

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'schedule') && ! Schema::hasColumn('sections', 'schedule_days')) {
                $table->json('schedule_days')->nullable()->after('schedule');
            }

            if (Schema::hasColumn('sections', 'meeting_starts_at') && ! Schema::hasColumn('sections', 'meeting_starts_time')) {
                $table->time('meeting_starts_time')->nullable()->after('meeting_starts_at');
            }

            if (Schema::hasColumn('sections', 'meeting_ends_at') && ! Schema::hasColumn('sections', 'meeting_ends_time')) {
                $table->time('meeting_ends_time')->nullable()->after('meeting_ends_at');
            }
        });

        DB::table('sections')
            ->select('section_id', 'schedule', 'meeting_starts_at', 'meeting_ends_at')
            ->orderBy('section_id')
            ->chunkById(100, function ($sections) {
                foreach ($sections as $section) {
                    DB::table('sections')
                        ->where('section_id', $section->section_id)
                        ->update([
                            'schedule_days' => $this->extractDays($section->schedule),
                            'meeting_starts_time' => $this->normaliseTime($section->meeting_starts_at),
                            'meeting_ends_time' => $this->normaliseTime($section->meeting_ends_at),
                        ]);
                }
            }, 'section_id');

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'schedule')) {
                $table->dropColumn('schedule');
            }
        });

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'schedule_days') && ! Schema::hasColumn('sections', 'schedule')) {
                $table->renameColumn('schedule_days', 'schedule');
            }
        });

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'meeting_starts_at')) {
                $table->dropColumn('meeting_starts_at');
            }

            if (Schema::hasColumn('sections', 'meeting_ends_at')) {
                $table->dropColumn('meeting_ends_at');
            }
        });

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'meeting_starts_time') && ! Schema::hasColumn('sections', 'meeting_starts_at')) {
                $table->renameColumn('meeting_starts_time', 'meeting_starts_at');
            }

            if (Schema::hasColumn('sections', 'meeting_ends_time') && ! Schema::hasColumn('sections', 'meeting_ends_at')) {
                $table->renameColumn('meeting_ends_time', 'meeting_ends_at');
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('sections')) {
            return;
        }

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'schedule') && ! Schema::hasColumn('sections', 'schedule_text')) {
                $table->string('schedule_text')->nullable()->after('schedule');
            }

            if (Schema::hasColumn('sections', 'meeting_starts_at') && ! Schema::hasColumn('sections', 'meeting_starts_text')) {
                $table->string('meeting_starts_text')->nullable()->after('meeting_starts_at');
            }

            if (Schema::hasColumn('sections', 'meeting_ends_at') && ! Schema::hasColumn('sections', 'meeting_ends_text')) {
                $table->string('meeting_ends_text')->nullable()->after('meeting_ends_at');
            }
        });

        DB::table('sections')
            ->select('section_id', 'schedule', 'meeting_starts_at', 'meeting_ends_at')
            ->orderBy('section_id')
            ->chunkById(100, function ($sections) {
                foreach ($sections as $section) {
                    $schedule = is_string($section->schedule)
                        ? json_decode($section->schedule, true)
                        : null;

                    DB::table('sections')
                        ->where('section_id', $section->section_id)
                        ->update([
                            'schedule_text' => is_array($schedule) ? implode(', ', $schedule) : null,
                            'meeting_starts_text' => $this->displayTime($section->meeting_starts_at),
                            'meeting_ends_text' => $this->displayTime($section->meeting_ends_at),
                        ]);
                }
            }, 'section_id');

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'schedule')) {
                $table->dropColumn('schedule');
            }

            if (Schema::hasColumn('sections', 'meeting_starts_at')) {
                $table->dropColumn('meeting_starts_at');
            }

            if (Schema::hasColumn('sections', 'meeting_ends_at')) {
                $table->dropColumn('meeting_ends_at');
            }
        });

        Schema::table('sections', function (Blueprint $table) {
            if (Schema::hasColumn('sections', 'schedule_text') && ! Schema::hasColumn('sections', 'schedule')) {
                $table->renameColumn('schedule_text', 'schedule');
            }

            if (Schema::hasColumn('sections', 'meeting_starts_text') && ! Schema::hasColumn('sections', 'meeting_starts_at')) {
                $table->renameColumn('meeting_starts_text', 'meeting_starts_at');
            }

            if (Schema::hasColumn('sections', 'meeting_ends_text') && ! Schema::hasColumn('sections', 'meeting_ends_at')) {
                $table->renameColumn('meeting_ends_text', 'meeting_ends_at');
            }
        });
    }

    private function extractDays(?string $schedule): ?string
    {
        if (! $schedule) {
            return null;
        }

        $upper = strtoupper($schedule);
        $days = [];

        foreach (self::DAY_ALIASES as $word => $day) {
            if (preg_match('/\b'.preg_quote($word, '/').'\b/', $upper)) {
                $days[] = $day;
            }
        }

        if ($days === []) {
            $prefix = preg_split('/[\d(]/', $upper)[0] ?? '';
            $compact = preg_replace('/[^A-Z]/', '', $prefix);
            $patterns = [
                'TTH' => ['TUE', 'THU'],
                'TH' => ['THU'],
                'MWF' => ['MON', 'WED', 'FRI'],
                'MW' => ['MON', 'WED'],
                'WF' => ['WED', 'FRI'],
                'TF' => ['TUE', 'FRI'],
            ];

            foreach ($patterns as $pattern => $patternDays) {
                if (str_contains($compact, $pattern)) {
                    array_push($days, ...$patternDays);
                    $compact = str_replace($pattern, '', $compact);
                }
            }

            foreach (str_split($compact) as $letter) {
                $day = match ($letter) {
                    'M' => 'MON',
                    'T' => 'TUE',
                    'W' => 'WED',
                    'F' => 'FRI',
                    'S' => 'SAT',
                    default => null,
                };

                if ($day) {
                    $days[] = $day;
                }
            }
        }

        $ordered = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
        $days = array_values(array_unique($days));
        usort($days, fn (string $first, string $second) => array_search($first, $ordered, true) <=> array_search($second, $ordered, true));

        return $days === [] ? null : json_encode($days);
    }

    private function normaliseTime(?string $value): ?string
    {
        if (! $value) {
            return null;
        }

        if (! preg_match('/(\d{1,2})(?::(\d{2}))?(?::(\d{2}))?\s*(AM|PM)?/i', trim($value), $match)) {
            return null;
        }

        $hour = (int) $match[1];
        $minute = (int) ($match[2] ?? 0);
        $second = (int) ($match[3] ?? 0);
        $period = strtoupper($match[4] ?? '');

        if ($period === 'PM' && $hour < 12) {
            $hour += 12;
        }

        if ($period === 'AM' && $hour === 12) {
            $hour = 0;
        }

        if ($hour > 23 || $minute > 59 || $second > 59) {
            return null;
        }

        return sprintf('%02d:%02d:%02d', $hour, $minute, $second);
    }

    private function displayTime(?string $value): ?string
    {
        $time = $this->normaliseTime($value);

        if (! $time) {
            return null;
        }

        [$hour, $minute] = array_map('intval', explode(':', $time));
        $period = $hour >= 12 ? 'PM' : 'AM';
        $displayHour = $hour % 12 ?: 12;

        return sprintf('%d:%02d %s', $displayHour, $minute, $period);
    }
};
