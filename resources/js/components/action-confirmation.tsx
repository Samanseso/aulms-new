import { ActionModalContentType } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { TriangleAlert } from 'lucide-react';
import { SetStateAction, useState } from 'react';
import InputError from './input-error';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Spinner } from './ui/spinner';

interface ActionConfirmationProps extends ActionModalContentType {
    setConfirmActionContent: React.Dispatch<SetStateAction<ActionModalContentType | undefined>>;
}

const ActionConfirmation = ({ url, message, action, data, promptPassword = false, setConfirmActionContent }: ActionConfirmationProps) => {
    const { props } = usePage<{ errors: { password: string | undefined } | undefined }>();

    const [password, setPassword] = useState('');
    const [processing, setProcessing] = useState(false);

    return (
        <Dialog open={true} onOpenChange={() => setConfirmActionContent(undefined)}>
            <DialogContent className="lg:max-w-md">
                <DialogTitle className="flex items-center gap-2">
                    <TriangleAlert className={action === 'Delete' ? 'text-red' : 'text-blue'} />
                    Caution!
                </DialogTitle>
                <DialogDescription>{message}</DialogDescription>
                {promptPassword && (
                    <div>
                        <Input
                            type="password"
                            name="password"
                            placeholder="Enter your password to proceed"
                            onChange={(e) => setPassword(e.target.value)}
                            className="mb-3 border-gray-300"
                        />
                        <InputError message={props.errors?.password} />
                    </div>
                )}
                <DialogFooter>
                    <Button variant="secondary" onClick={() => setConfirmActionContent(undefined)}>
                        No, keep it
                    </Button>
                    <Link
                        href={url}
                        onSuccess={() => setConfirmActionContent(undefined)}
                        data={{ ...(data || undefined), password: password }}
                        as="div"
                    >
                        <Button disabled={processing} onClick={() => setProcessing(true)} variant={action == 'Delete' ? 'destructive' : 'default'}>
                            {processing && <Spinner />}
                            Yes, {action}!
                        </Button>
                    </Link>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default ActionConfirmation;
