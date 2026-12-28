import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface ImageScrollItemI {
    title: string;
    text?: string;
    image?: UiLibImageI;
}

export interface ImageScrollI {
    title?: string;
    intro?: string;
    items?: ImageScrollItemI[];
}
