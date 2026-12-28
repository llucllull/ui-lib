import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface GalleryModalI {
    images?: UiLibImageI[];
    startIndex?: number;
}

export interface GalleryModalLabelsI {
    close: string;
    previous: string;
    next: string;
    gallery: string;
}
