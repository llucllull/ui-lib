import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface PartnerI {
    name: string;
    image: UiLibImageI;
    url?: string;
}

export interface PartnersSectionI {
    title?: string;
    text?: string;
    partners?: PartnerI[];
    variant?: 'grid' | 'marquee';
}
