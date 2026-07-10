<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserRequest;
use App\Models\Instructor;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\RedirectResponse;
use App\Concerns\PasswordValidationRules;

class UserController extends Controller
{
    use PasswordValidationRules;

    public function activate(User $user): RedirectResponse
    {
        $user->status = 'active';
        $user->save();

        return back()->with([
            'modal_status'  => 'success',
            'modal_action'  => 'update',
            'modal_title'   => 'Activation successful!',
            'modal_message' => 'User was activated successfully.',
        ]);
    }

    public function deactivate(User $user): RedirectResponse
    {
        $user->status = 'inactive';
        $user->save();

        return back()->with([
            'modal_status' => "success",
            'modal_action' => "update",
            'modal_title' => "Deactivation successful!",
            'modal_message' => "User was deactivated successfully.",
        ]);
    }

    public function bulk_activate(Request $request)
    {
        $validated = $request->validate([
            'user_ids' => ['required', 'array', 'min:1'],
            'user_ids.*' => ['integer', 'exists:users,user_id'],
        ]);

        User::query()
            ->whereIn('user_id', $validated['user_ids'])
            ->update(['status' => 'active']);

        return back()->with([
            'modal_status' => "success",
            'modal_action' => "update",
            'modal_title' => "Activation successful!",
            'modal_message' => "Users were activated successfully.",
            'signal_deselect' => (string) Str::uuid(),
        ]);
    }

    public function bulk_deactivate(Request $request)
    {
        $validated = $request->validate([
            'user_ids' => ['required', 'array', 'min:1'],
            'user_ids.*' => ['integer', 'exists:users,user_id'],
        ]);

        User::query()
            ->whereIn('user_id', $validated['user_ids'])
            ->update(['status' => 'inactive']);

        return back()->with([
            'modal_status' => "success",
            'modal_action' => "update",
            'modal_title' => "Deactivation successful!",
            'modal_message' => "Users were deactivated successfully.",
            'signal_deselect' => (string) Str::uuid(),
        ]);
    }

    public function destroy(User $user): RedirectResponse
    {
        // Cascade soft-delete to student/instructor profiles
        Student::where('user_id', $user->user_id)->each(fn (Student $s) => $s->delete());
        Instructor::where('user_id', $user->user_id)->each(fn (Instructor $i) => $i->delete());

        $user->delete();

        return back()->with([
            'modal_status' => "success",
            'modal_action' => "delete",
            'modal_title' => "Delete successful!",
            'modal_message' => "User was deleted successfully.",
        ]);
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        $validated = $request->validate([
            'name'   => ['sometimes', 'string', 'max:255'],
            'email'  => ['sometimes', 'email', Rule::unique('users', 'email')->ignore($user->getKey(), $user->getKeyName())],
            'role'   => ['sometimes', 'string', 'in:administrator,instructor,student'],
            'status' => ['sometimes', 'string', 'in:active,inactive'],
        ]);

        $user->update($validated);

        return back()->with([
            'modal_status' => "success",
            'modal_action' => "update",
            'modal_title' => "Update successful!",
            'modal_message' => "User was updated successfully.",
        ]);
    }

    public function bulk_delete(Request $request) {
        $validated = $request->validate([
            'password' => $this->currentPasswordRules(),
            'user_ids' => ['required', 'array', 'min:1'],
            'user_ids.*' => ['integer', 'exists:users,user_id'],
        ]);

        $userIds = $validated['user_ids'];

        // Cascade soft-delete to student/instructor profiles
        Student::whereIn('user_id', $userIds)->each(fn (Student $s) => $s->delete());
        Instructor::whereIn('user_id', $userIds)->each(fn (Instructor $i) => $i->delete());

        User::destroy($userIds);

        return back()->with([
            'modal_status' => "success",
            'modal_action' => "update",
            'modal_title' => "Deletion successful!",
            'modal_message' => "Users were deleted successfully.",
            'signal_deselect' => (string) Str::uuid(),
        ]);
    }
}
