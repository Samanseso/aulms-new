import { cn } from '@/lib/utils';
import { BookOpenCheck, type LucideIcon } from 'lucide-react';

interface EmptyTableStateProps {
    message: string;
    className?: string;
    icon?: LucideIcon;
}

interface EmptyTableRowProps extends EmptyTableStateProps {
    colSpan: number;
}

export function EmptyTableState({ message, className, icon: Icon = BookOpenCheck }: EmptyTableStateProps) {
    return (
        <div className={cn('flex min-h-80 flex-col items-center justify-center bg-white text-slate-400 dark:bg-neutral-900 dark:text-neutral-500', className)}>
            <Icon className="mb-3 size-8" />
            <p className="text-sm">{message}</p>
        </div>
    );
}

export function EmptyTableRow({ colSpan, ...props }: EmptyTableRowProps) {
    return (
        <tr>
            <td colSpan={colSpan} className="p-0">
                <EmptyTableState {...props} className={cn('m-4', props.className)} />
            </td>
        </tr>
    );
}
