import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface TimelineEntryI {
    period?: string;
    title: string;
    subtitle?: string;
    text?: string;
}

export interface TimelineI {
    title?: string;
    image?: UiLibImageI;
    items?: TimelineEntryI[];
    variant?: 'highlight' | 'plain';
}
