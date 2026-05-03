<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Instructor;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Str;

class InstructorController extends Controller
{
    public function index(Request $request)
    {
        $rows = min(max((int) $request->input('rows', 10), 1), 100);
        $search = trim((string) $request->input('search', ''));

        $instructors = Instructor::query()
            ->with('user:user_id,status')
            ->when($search !== '', function ($query) use ($search) {
                $query->where(function ($inner) use ($search) {
                    $inner
                        ->where('first_name', 'like', "%{$search}%")
                        ->orWhere('last_name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('branch', 'like', "%{$search}%")
                        ->orWhere('department', 'like', "%{$search}%");
                });
            })
            ->orderBy('last_name')
            ->orderBy('first_name')
            ->paginate($rows)
            ->withQueryString();

        return Inertia::render('admin/users/instructors', [
            'instructors' => $instructors,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        // VALIDATION
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'email'      => 'required|email|unique:users,email',
            'branch'     => 'required|string|max:255',
            'department' => 'required|string|max:255',
        ]);

        DB::beginTransaction();

        try {
            // CREATE USER FIRST
            $password = Str::lower($validated['last_name']) . date('Y');

            $user = User::create([
                'name'     => $validated['first_name'] . ' ' . $validated['last_name'],
                'email'    => $validated['email'],
                'password' => Hash::make($password),
                'role'     => 'instructor',
            ]);

            // CREATE INSTRUCTOR
            Instructor::create([
                'first_name' => $validated['first_name'],
                'last_name'  => $validated['last_name'],
                'email'      => $validated['email'],
                'branch'     => $validated['branch'],
                'department' => $validated['department'],
                'user_id'    => $user->user_id,
            ]);

            DB::commit();

            return redirect()->route('instructor.index')->with([
                'modal_status'  => 'success',
                'modal_action'  => 'create',
                'modal_title'   => 'Create successful!',
                'modal_message' => "Instructor account for {$user->name} was created successfully.",
            ]);
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to create instructor. ' . $e->getMessage(),
            ]);
        }
    }

    public function update(Request $request, Instructor $instructor): RedirectResponse
    {
        // VALIDATION
        $validated = $request->validate([
            'first_name' => ['required', 'string', 'max:255'],
            'last_name'  => ['required', 'string', 'max:255'],
            'branch'     => ['required', 'string', 'max:255'],
            'department' => ['required', 'string', 'max:255'],
            'user_id'    => ['required', 'exists:users,user_id'],
            'status'     => ['required', 'in:active,inactive'],
        ]);

        DB::beginTransaction();

        try {
            // UPDATE USER (email)
            $instructor->user()->update([
                'status' => $validated['status'],
                'name'  => $validated['first_name'] . ' ' . $validated['last_name'],
            ]);

            // UPDATE INSTRUCTOR
            $instructor->update([
                'first_name' => $validated['first_name'],
                'last_name'  => $validated['last_name'],
                'branch'     => $validated['branch'],
                'department' => $validated['department'],
                'user_id'    => $validated['user_id'],
            ]);

            DB::commit();

            return back()->with([
                'modal_status'  => 'success',
                'modal_action'  => 'update',
                'modal_title'   => 'Update successful!',
                'modal_message' => 'Instructor was updated successfully.',
            ]);
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->withErrors([
                'error' => 'Failed to update instructor. ' . $e->getMessage(),
            ]);
        }
    }
}
