import { ModalType } from '@/types';
import { router } from '@inertiajs/react';
import { SetStateAction, useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from './ui/dialog';

interface ModalProps {
    content: ModalType;
    setModalContent: React.Dispatch<SetStateAction<ModalType | undefined>>;
}

export function Modal({ content, setModalContent }: ModalProps) {
    const [open, setOpen] = useState(true);

    const onModalClose = (open: boolean) => {
        if (!open) {
            // this prevent modal rerender when modal values are reused
            router.reload({ only: ['modal'] });

            setModalContent(undefined);
            setOpen(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={(open) => onModalClose(open)} modal={true}>
            <DialogContent>
                <DialogTitle>{content?.title}</DialogTitle>
                <DialogDescription>{content?.message}</DialogDescription>
                <DialogFooter>
                    <Button onClick={() => onModalClose(false)}>Okay</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
