import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export type ImageBlockTone = 'surface' | 'highlight' | 'primary' | 'dark';

export interface ImageBlockItemI {
    /** Cifra o palabra grande. Se ignora si hay imagen. */
    value?: string;
    /** Parte pequeña al lado de la cifra, p. ej. "%". */
    suffix?: string;
    text?: string;
    image?: UiLibImageI;
    tone?: ImageBlockTone;
}

export interface ImageBlockI {
    items?: ImageBlockItemI[];
}
