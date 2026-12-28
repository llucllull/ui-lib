import { UiLibFeedbackVariant } from '@lluc_llull/ui-lib/interfaces';

export interface ToastActionI {
    label: string;
    handler: () => void;
}

export interface ToastOptionsI {
    text: string;
    title?: string;
    variant?: UiLibFeedbackVariant;
    /** Milisegundos hasta que se cierra solo. 0 = se queda hasta que lo cierren. */
    duration?: number;
    action?: ToastActionI;
}

export interface ToastI extends Required<Pick<ToastOptionsI, 'text' | 'variant' | 'duration'>> {
    id: number;
    title?: string;
    action?: ToastActionI;
    leaving: boolean;
}

export type ToastPosition = 'bottom-right' | 'bottom-center' | 'top-right';
