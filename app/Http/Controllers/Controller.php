<?php

namespace App\Http\Controllers;

abstract class Controller
{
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
