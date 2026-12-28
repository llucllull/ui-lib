import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';

export interface InfoModalI {
    title?: string;
    text?: string;
    icon?: string;
    actions?: UiLibButtonI[];
}
