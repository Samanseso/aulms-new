<?php

namespace App\Http\Controllers;

use App\Models\AuditLog;
use Illuminate\Database\Eloquent\Model;

abstract class Controller
{
    protected function audit(string $action, ?Model $auditable = null, array $payload = []): void
    {
        $user = request()->user();

        if ($user) {
            AuditLog::record($user, $action, $auditable, $payload);
        }
    }

    /**
     * Escape LIKE wildcard characters so user input is treated as literal text.
     */
    protected function escapeLike(string $value): string
    {
        return str_replace(['%', '_'], ['\\%', '\\_'], $value);
    }

    protected function modalFlash(
        string $module,
        string $action,
        ?string $message = null,
        ?string $title = null,
        string $status = 'success',
    ): array {
        $titles = [
            'create' => 'Create successful!',
            'update' => 'Update successful!',
            'delete' => 'Delete successful!',
            'copy' => 'Copy successful!',
            'grade' => 'Grades saved!',
            'publish' => 'Post successful!',
            'finalize' => 'Finalize successful!',
            'save' => 'Save successful!',
        ];

        $verbs = [
            'create' => 'created',
            'update' => 'updated',
            'delete' => 'deleted',
            'copy' => 'copied',
            'grade' => 'saved',
            'publish' => 'posted to students',
            'finalize' => 'finalized',
            'save' => 'saved',
        ];

        return [
            'modal_status' => $status,
            'modal_action' => $action,
            'modal_title' => $title ?? ($titles[$action] ?? 'Success!'),
            'modal_message' => $message ?? "{$module} was ".($verbs[$action] ?? 'processed').' successfully.',
        ];  
    }
}
