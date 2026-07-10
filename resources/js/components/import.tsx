import { RouteDefinition } from '@/wayfinder';
import { Form } from '@inertiajs/react';
import { Upload } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle } from './ui/dialog';
import { Spinner } from './ui/spinner';

interface StudentImportProps {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    entityLabel: string;
    importAction: RouteDefinition<'post'>;
    showProgressToast?: boolean;
}

export function Import({ open, setOpen, entityLabel, importAction, showProgressToast }: StudentImportProps) {
    const [file, setFile] = useState<File | null>(null);
    const shouldShowProgressToast = showProgressToast ?? true; // default to true since all our imports want progress tracking

    const onModalClose = (open: boolean) => {
        if (!open) {
            setFile(null);
            setOpen(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const dispatchImportEvent = (eventName: 'import:started' | 'import:failed') => {
        if (!shouldShowProgressToast) {
            return;
        }

        window.dispatchEvent(
            new CustomEvent(eventName, {
                detail: { entityLabel },
            }),
        );
    };

    return (
        <Dialog open={open} onOpenChange={(open) => onModalClose(open)} modal={true}>
            <DialogContent>
                <Form
                    action={importAction.url}
                    method={importAction.method}
                    onStart={() => dispatchImportEvent('import:started')}
                    onError={() => dispatchImportEvent('import:failed')}
                    onSuccess={() => onModalClose(false)}
                >
                    {({ processing }) => (
                        <div>
                            <DialogTitle className="mb-3">Import {entityLabel}</DialogTitle>
                            <DialogDescription>Select an Excel or CSV file to import {entityLabel} data.</DialogDescription>
                            <div className="bg-blue/20 relative mt-4 h-35 rounded-lg">
                                <input
                                    type="file"
                                    name="file"
                                    accept=".xlsx,.xls,.csv"
                                    onChange={handleFileChange}
                                    autoFocus={false}
                                    disabled={processing}
                                    className="border-blue h-full w-full cursor-pointer rounded-lg border-2 border-dashed text-transparent focus:shadow-none focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                />
                                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                                    <Upload className="h-5 w-5 text-blue-500" />
                                    <p className="text-muted-foreground text-sm">{file ? file.name : 'Select a file'}</p>
                                </div>
                            </div>

                            <DialogFooter className="mt-6 gap-2">
                                <DialogClose asChild>
                                    <Button variant="secondary" onClick={() => onModalClose(false)}>
                                        Cancel
                                    </Button>
                                </DialogClose>
                                <Button className="selected" type="submit" disabled={processing}>
                                    {processing && <Spinner />}
                                    Upload
                                </Button>
                            </DialogFooter>
                        </div>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
