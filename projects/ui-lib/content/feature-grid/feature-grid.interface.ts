import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';

export interface FeatureGridItemI {
    icon?: string;
    title: string;
    text?: string;
    tag?: string;
    link?: UiLibButtonI;
}

export interface FeatureGridI {
    pretitle?: string;
    button?: UiLibButtonI;
    items?: FeatureGridItemI[];
}
