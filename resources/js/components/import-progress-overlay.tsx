import { usePage } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2, RefreshCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';

type ImportProgressPayload = {
    import_id: string;
    processed: number;
    successful: number;
    failed: number;
    total: number;
    timestamp?: string;
    student?: Record<string, any>;
};

export default function ImportProgressOverlay() {
    const { auth } = usePage<{ auth: { user: { user_id: number } } }>().props;
    const userId = auth?.user?.user_id;

    const [active, setActive] = useState(false);
    const [entityLabel, setEntityLabel] = useState('Records');
    const [processed, setProcessed] = useState(0);
    const [successful, setSuccessful] = useState(0);
    const [failed, setFailed] = useState(0);
    const [total, setTotal] = useState(0);
    const [completed, setCompleted] = useState(false);

    useEffect(() => {
        const handleImportStarted = (event: Event) => {
            const detail = (event as CustomEvent<{ entityLabel?: string }>).detail ?? {};
            setActive(true);
            setEntityLabel(detail.entityLabel || 'Records');
            setProcessed(0);
            setSuccessful(0);
            setFailed(0);
            setTotal(0);
            setCompleted(false);
        };

        const handleImportFailed = () => {
            setActive(false);
        };

        window.addEventListener('import:started', handleImportStarted);
        window.addEventListener('import:failed', handleImportFailed);

        return () => {
            window.removeEventListener('import:started', handleImportStarted);
            window.removeEventListener('import:failed', handleImportFailed);
        };
    }, []);

    useEffect(() => {
        if (!userId || !(window as any).Echo) {
            return;
        }

        const echo = (window as any).Echo;
        const channelName = `users.${userId}`;
        const channel = echo.private(channelName);

        const handleProgressUpdate = (payload: ImportProgressPayload) => {
            setActive(true);
            setProcessed(payload.processed);
            setSuccessful(payload.successful);
            setFailed(payload.failed);
            setTotal(payload.total);

            if (payload.processed >= payload.total && payload.total > 0) {
                setCompleted(true);
            }

            if (payload.student) {
                window.dispatchEvent(
                    new CustomEvent('import:row-succeeded', {
                        detail: { type: 'student', data: payload.student },
                    }),
                );
            }
        };

        channel.listen('.ImportProgressUpdated', handleProgressUpdate);

        channel.notification((notification: Record<string, any>) => {
            if (notification.type === 'App\\Notifications\\ImportReportNotification') {
                const report = notification.report || notification.data?.report;
                if (report) {
                    setProcessed(report.total);
                    setSuccessful(report.succeeded);
                    setFailed(report.failed);
                    setTotal(report.total);
                    setCompleted(true);
                }
            }
        });

        return () => {
            try {
                channel.stopListening('.ImportProgressUpdated');
            } catch (err) {
                console.error(err);
            }
        };
    }, [userId]);

    if (!active) return null;

    const percentage = total > 0 ? Math.min(Math.round((processed / total) * 100), 100) : 0;

    return (
        <div className="fixed right-5 bottom-5 z-[9999] w-80 max-w-sm rounded-xl border border-slate-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-md transition-all duration-300 dark:border-neutral-800/80 dark:bg-neutral-900/95">
            <div className="mb-3 flex items-start justify-between">
                <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Importing {entityLabel}</h4>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">{completed ? 'Import complete' : 'Processing spreadsheet rows...'}</p>
                </div>
                <button
                    onClick={() => setActive(false)}
                    className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-neutral-800"
                >
                    <X size={15} />
                </button>
            </div>

            <div className="space-y-3">
                {/* PROGRESS BAR */}
                <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-neutral-300">
                        <span>{percentage}%</span>
                        <span>
                            {processed} of {total || '?'} rows
                        </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-neutral-800">
                        <div className="h-full rounded-full bg-blue-600 transition-all duration-300" style={{ width: `${percentage}%` }} />
                    </div>
                </div>

                {/* DETAILS ROWS */}
                <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-center dark:border-neutral-800">
                    <div>
                        <span className="block text-xs font-medium text-slate-400 dark:text-neutral-500">Processed</span>
                        <span className="text-sm font-semibold text-slate-800 dark:text-neutral-200">{processed}</span>
                    </div>
                    <div>
                        <span className="block text-xs font-medium text-slate-400 dark:text-neutral-500">Succeeded</span>
                        <span className="text-sm font-semibold text-green-600 dark:text-green-400">{successful}</span>
                    </div>
                    <div>
                        <span className="block text-xs font-medium text-slate-400 dark:text-neutral-500">Failed</span>
                        <span className="text-sm font-semibold text-rose-600 dark:text-rose-400">{failed}</span>
                    </div>
                </div>

                {/* COMPLETED CARD STATUS */}
                {completed && (
                    <div
                        className={`mt-3 flex items-start gap-2.5 rounded-lg p-2.5 text-xs ${
                            failed > 0
                                ? 'border border-amber-100 bg-amber-50 text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300'
                                : 'border border-green-100 bg-green-50 text-green-800 dark:border-green-900/50 dark:bg-green-950/30 dark:text-green-300'
                        }`}
                    >
                        {failed > 0 ? (
                            <>
                                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-500" />
                                <div>
                                    <span className="font-semibold">Import completed with issues.</span>
                                    <p className="mt-0.5 opacity-90">Some rows could not be imported. Check your notification panel for details.</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-500" />
                                <div>
                                    <span className="font-semibold">Import finished successfully!</span>
                                    <p className="mt-0.5 opacity-90">All rows have been successfully processed.</p>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* SPINNING INDICATOR */}
                {!completed && (
                    <div className="flex items-center justify-center gap-1.5 pt-1 text-xs font-medium text-blue-500 dark:text-blue-400">
                        <RefreshCw className="size-3 animate-spin" />
                        <span>Processing spreadsheet...</span>
                    </div>
                )}
            </div>
        </div>
    );
}
