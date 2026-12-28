import { UiLibButtonI, UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface CaosScrollI {
    title?: string;
    text?: string;
    button?: UiLibButtonI;
    link?: UiLibButtonI;
    /** Hasta 10 imágenes; en móvil se muestran las 6 primeras. */
    images?: UiLibImageI[];
}
