import { usePage } from '@inertiajs/react';
import { BookOpen, Check, FileText, Users } from 'lucide-react';

const steps = [
    { title: 'Basic Details', icon: FileText },
    { title: 'Academic Info', icon: BookOpen },
    { title: 'Scheduling', icon: Users },
];

const CreateSectionStepper = ({ step }: { step: number }) => {
    const { props } = usePage();
    console.log(props);

    return (
        <ol className={`flex w-full items-center space-y-4 p-7 pb-4 sm:flex sm:space-y-0 sm:space-x-8 rtl:space-x-reverse`}>
            {steps.map((item, index) => (
                <li
                    className={`me-0 mb-4 flex items-center xl:space-x-2 ${
                        index + 1 < steps.length &&
                        "w-full after:ms-2 after:me-2 after:h-1 after:w-full after:rounded-full after:border-4 after:border-b after:border-gray-300 after:content-[''] after:lg:me-2"
                    }`}
                    key={item.title}
                >
                    <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full lg:h-9 lg:w-9 ${
                            step > index + 1 ? 'bg-blue-600 text-white' : step === index + 1 ? 'bg-blue-100 text-blue-600' : 'bg-gray-200'
                        }`}
                    >
                        {step > index + 1 ? <Check size={20} /> : <item.icon size={20} />}
                    </span>
                    <span className="hidden xl:block">
                        <h3 className={`text-sm text-nowrap ${step > index + 1 && 'text-blue-600'}`}>{item.title}</h3>
                    </span>
                </li>
            ))}
        </ol>
    );
};

export default CreateSectionStepper;
