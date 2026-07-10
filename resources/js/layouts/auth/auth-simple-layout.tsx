import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <div className="bg-background flex min-h-screen flex-col items-center justify-center gap-6 lg:p-10">
            <div className="h-screen w-full max-w-md bg-white p-5 shadow lg:h-fit lg:rounded-xl">
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col items-center">
                        <Link href={route('home')} className="flex flex-col items-center gap-2 font-medium">
                            <div className="flex h-30 w-30 items-center justify-center rounded-md">
                                <img src="/assets/images/aulogo.png" alt="AU Logo" />
                            </div>
                        </Link>

                        <h1 className="mt-1 mb-6 text-3xl font-bold text-slate-900">aulms</h1>

                        <div className="text-center">
                            <p className="text-muted-foreground text-center text-sm">{description}</p>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
