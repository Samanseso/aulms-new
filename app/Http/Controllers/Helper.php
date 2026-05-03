<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use Illuminate\Http\Request;

class Helper extends Controller
{
    public static function getDepartmentsFromBranch(Branch $branch)
    {
        $departments = $branch->departments()->pluck(['department_id, name']);
        return $departments;
    }
}
