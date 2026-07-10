import { type ReactNode } from 'react';

import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';

import ActionConfirmation from '@/components/action-confirmation';
import { useConfirmAction } from '@/components/context/confirm-action-context';
import { useModal } from '@/components/context/modal-context';
import ImportProgressOverlay from '@/components/import-progress-overlay';
import { Modal } from '@/components/modal';
import type { BreadcrumbItem, ModalType } from '@/types';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default ({ children, breadcrumbs, ...props }: AppLayoutProps) => {
    const page_props = usePage<{ modal: ModalType }>().props;

    const { confirmActionContent, setConfirmActionContent: setConfimActionContent } = useConfirmAction();
    const { modalContent, setModalContent } = useModal();

    useEffect(() => {
        setModalContent(page_props.modal);
    }, [page_props.modal]);

    return (
        <AppLayoutTemplate breadcrumbs={breadcrumbs} {...props}>
            {confirmActionContent && (
                <ActionConfirmation
                    url={confirmActionContent.url}
                    message={confirmActionContent.message}
                    action={confirmActionContent.action}
                    data={confirmActionContent.data}
                    promptPassword={confirmActionContent.promptPassword}
                    setConfirmActionContent={setConfimActionContent}
                />
            )}

            {modalContent && modalContent.status && <Modal content={modalContent} setModalContent={setModalContent} />}

            <ImportProgressOverlay />

            {children}
        </AppLayoutTemplate>
    );
};
