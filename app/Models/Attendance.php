<?php

namespace App\Models;

/**
 * Backward-compatible alias for older attendance references.
 *
 * New code should use AttendanceRecord directly. The old attendances table is
 * removed by the 2026_05_01_000004 migration.
 */
class Attendance extends AttendanceRecord
{
}
