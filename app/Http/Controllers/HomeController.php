<?php

namespace App\Http\Controllers;

use App\Models\AcademicTerm;
use App\Models\Alumni;
use App\Models\AlumniPersonalDetails;
use App\Models\Instructor;
use App\Models\Post;
use App\Models\SchoolYear;
use App\Models\Section;
use App\Support\AdminDashboardReportService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class HomeController extends Controller
{
    public function index(Request $request)
    {
        if (Auth::check()) {
            // Redirect to email verification if not verified
            $user = Auth::user();

            switch ($user->role) {
                case 'administrator':
                    return Inertia::render('dashboard');
                case 'instructor':

                    $instructor = Instructor::where('user_id', $user->user_id)->firstOrFail();
                    
                    return Inertia::render('instructor/my-classes', [
                        'sections' => Section::where('instructor_id', $instructor->instructor_id)
                            ->with(['subject', 'enrollments'])
                            ->get(),
                    ]);
                case 'student':
                    return redirect()->route('student.classes.index');
                default:
                    abort(403, 'Unauthorized');
            }
        }

        return redirect()->route('login');
    }
}
