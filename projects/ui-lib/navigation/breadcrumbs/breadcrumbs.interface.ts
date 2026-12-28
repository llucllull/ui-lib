import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';

export interface BreadcrumbsI {
    /** De la raíz a la página actual; la última es la actual y no lleva enlace. */
    items: UiLibButtonI[];
}
