import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';

export interface VideoModalI {
    url?: string;
    title?: string;
    poster?: UiLibImageI;
}

export type VideoSource =
    | { kind: 'youtube' | 'vimeo'; embedUrl: string }
    | { kind: 'file'; src: string }
    | { kind: 'none' };
