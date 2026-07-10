<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AdminController extends Controller
{
    public function index(Request $request)
    {
        $rows = min(max((int) $request->input('rows', 10), 1), 100);
        $search = trim((string) $request->input('search', ''));

        $status = $request->input('status');
        $sortBy = $request->input('sort_by', 'created_at');
        $sortDir = $request->input('sort_dir', 'desc');

        $allowedSorts = ['name', 'email', 'status', 'created_at'];
        if (!in_array($sortBy, $allowedSorts)) {
            $sortBy = 'created_at';
        }
        $sortDir = in_array(strtolower($sortDir), ['asc', 'desc']) ? $sortDir : 'desc';

        if ($search !== '') {
            $admins = User::search($search)
                ->query(fn ($query) => $query->where('role', 'administrator')
                    ->when($status, fn($q) => $q->where('users.status', $status))
                    ->orderBy("users.{$sortBy}", $sortDir)
                )
                ->paginate($rows)
                ->withQueryString();
        } else {
            $admins = User::query()
                ->where('role', 'administrator')
                ->when($status, fn($q) => $q->where('status', $status))
                ->orderBy($sortBy, $sortDir)
                ->paginate($rows)
                ->withQueryString();
        }

        return Inertia::render('admin/users/admins', [
            'admins' => $admins,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'status' => ['required', Rule::in(['active', 'inactive'])],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $admin = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'role' => 'administrator',
            'status' => $validated['status'],
            'password' => Hash::make($validated['password']),
            'email_verified_at' => now(),
        ]);
        $this->audit('admin.created', $admin, ['email' => $admin->email]);

        return back()->with($this->modalFlash('Administrator', 'create', 'Administrator account was created successfully.'));
    }

    public function update(Request $request, User $admin): RedirectResponse
    {
        $this->ensureAdministrator($admin);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($admin->user_id, 'user_id')],
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        $admin->update($validated);
        $this->audit('admin.updated', $admin, ['email' => $admin->email]);

        return back()->with($this->modalFlash('Administrator', 'update', 'Administrator account was updated successfully.'));
    }

    public function setStatus(Request $request, User $admin): RedirectResponse
    {
        $this->ensureAdministrator($admin);

        $validated = $request->validate([
            'status' => ['required', Rule::in(['active', 'inactive'])],
        ]);

        if ((int) $admin->user_id === (int) $request->user()->user_id && $validated['status'] === 'inactive') {
            return back()->withErrors(['status' => 'You cannot deactivate your own administrator account.']);
        }

        $admin->update(['status' => $validated['status']]);
        $this->audit('admin.status_updated', $admin, ['status' => $validated['status']]);

        return back()->with($this->modalFlash('Administrator', 'update', 'Administrator status was updated successfully.'));
    }

    public function resetPassword(Request $request, User $admin): RedirectResponse
    {
        $this->ensureAdministrator($admin);

        $validated = $request->validate([
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ]);

        $admin->update(['password' => Hash::make($validated['password'])]);
        $this->audit('admin.password_reset', $admin);

        return back()->with($this->modalFlash('Administrator password', 'update', 'Administrator password was reset successfully.'));
    }

    public function destroy(Request $request, User $admin): RedirectResponse
    {
        $this->ensureAdministrator($admin);

        if ((int) $admin->user_id === (int) $request->user()->user_id) {
            return back()->withErrors(['admin' => 'You cannot delete your own administrator account.']);
        }

        $admin->delete();
        $this->audit('admin.deleted', $admin, ['email' => $admin->email]);

        return back()->with($this->modalFlash('Administrator', 'delete', 'Administrator account was deleted successfully.'));
    }

    private function ensureAdministrator(User $user): void
    {
        abort_unless($user->role === 'administrator', 404);
    }
}
