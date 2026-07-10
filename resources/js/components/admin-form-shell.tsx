import type { ReactNode } from 'react';

interface AdminFormShellProps {
    title: string;
    description: string;
    backHref: string;
    backLabel: string;
    children: ReactNode;
}

export default function AdminFormShell({ title, description, backHref, backLabel, children }: AdminFormShellProps) {
    return (
        <div className="m-4 rounded-lg bg-white shadow dark:bg-neutral-900 dark:shadow-neutral-950/30">
            {/* <Button asChild variant="ghost" className="mb-4 px-0 text-slate-600 hover:bg-transparent hover:text-slate-900">
                <Link href={backHref}>
                    <ArrowLeft className="size-4" />
                    {backLabel}
                </Link>
            </Button> */}

            <div className="overflow-hidden">
                <div className="border-b px-10 py-4">
                    <h1 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h1>
                    <p className="mt-1 text-sm text-slate-500 dark:text-neutral-400">{description}</p>
                </div>

                <div className="my-4 h-[calc(100vh-230px)] overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-gray-500 [&::-webkit-scrollbar-track]:bg-transparent">
                    {children}
                </div>
            </div>
        </div>
    );
}
