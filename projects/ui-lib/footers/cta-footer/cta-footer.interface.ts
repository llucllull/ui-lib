import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';

export interface CtaFooterColumnI {
    title?: string;
    items: UiLibButtonI[];
}

export interface CtaFooterI {
    title?: string;
    actions?: UiLibButtonI[];
    columns?: CtaFooterColumnI[];
    legal?: string;
    wordmark?: string;
}
