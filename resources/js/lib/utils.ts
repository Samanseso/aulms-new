import { InertiaLinkProps } from '@inertiajs/react';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : (url as any).url;
}

export const QUESTION_TYPES = [
    { value: 'multiple_choice', label: 'Multiple Choice' },
    { value: 'identification', label: 'Identification' },
    { value: 'enumeration', label: 'Enumeration' },
    { value: 'essay', label: 'Essay' },
];

export const OPTION_LABELS = ['A', 'B', 'C', 'D'];
