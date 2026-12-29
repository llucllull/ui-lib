import { UiLibButtonI, UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface WorkListItemI {
    title: string;
    /** Línea corta junto al número: fechas, cargo o lugar. */
    meta?: string;
    text?: string;
    link?: UiLibButtonI;
    image?: UiLibImageI;
}

export interface WorkListI {
    title?: string;
    intro?: string;
    items?: WorkListItemI[];
}
