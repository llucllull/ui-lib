import { UiLibButtonI, UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface ShowcaseItemI {
    title: string;
    text?: string;
    /** Dato corto a la derecha del título: año, tipo de proyecto… */
    meta?: string;
    image: UiLibImageI;
    link?: UiLibButtonI;
}

export interface ShowcaseGridI {
    title?: string;
    button?: UiLibButtonI;
    items?: ShowcaseItemI[];
}
