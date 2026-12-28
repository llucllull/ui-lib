import { UiLibFeedbackVariant } from '@lluc_llull/ui-lib/interfaces';

export interface AlertI {
    variant?: UiLibFeedbackVariant;
    title?: string;
    text?: string;
    dismissible?: boolean;
}
