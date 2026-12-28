import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';

export type BentoTone = 'highlight' | 'primary' | 'dark' | 'surface';
export type BentoSize = 'regular' | 'wide' | 'tall';

export interface BentoItemI {
    value: string;
    text?: string;
    tone?: BentoTone;
    size?: BentoSize;
    button?: UiLibButtonI;
}

export interface BentoGridI {
    title?: string;
    items?: BentoItemI[];
}
