import { Head } from '@inertiajs/react';
import CreateSectionLayout from '@/layouts/create-section-layout';

export default function CreateSection({ step }: { step: number }) {
    return (
        <>
            <Head title="Create Section" />
            <CreateSectionLayout>
                <div className="max-w-2xl mx-auto">
                    {step === 1 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold text-slate-900">Basic Details</h2>
                            {/* Section basic details form will go here */}
                            <p className="text-slate-600">Add section code, name, and other basic information.</p>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold text-slate-900">Academic Info</h2>
                            {/* Section academic details form will go here */}
                            <p className="text-slate-600">Select course, subject, and instructor.</p>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6">
                            <h2 className="text-xl font-bold text-slate-900">Scheduling</h2>
                            {/* Section scheduling form will go here */}
                            <p className="text-slate-600">Set capacity, schedule, and other details.</p>
                        </div>
                    )}
                </div>
            </CreateSectionLayout>
        </>
    );
}
