import CreateSectionStepper from '@/components/create-section-stepper';
import { usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

export default function CreateSectionLayout({ children }: PropsWithChildren) {
    const { props } = usePage<{ step: number }>();

    // When server-side rendering, we only render the layout on the client...
    if (typeof window === 'undefined') {
        return null;
    }

    return (
        <div className="mx-4 my-4 rounded-lg bg-white shadow">
            <CreateSectionStepper step={props.step} />
            <div className="p-6">{children}</div>
        </div>
    );
}
