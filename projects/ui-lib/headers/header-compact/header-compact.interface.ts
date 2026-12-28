import { UiLibButtonI, UiLibImageI, UiLibNavItemsI, UiLibSocialItemsI } from '@lluc_llull/ui-lib/interfaces';

export interface HeaderCompactI {
    logo?: UiLibImageI;
    logoText?: string;
    badge?: string;
    homeLink?: UiLibButtonI;
    navItems?: UiLibNavItemsI[];
    secondaryAction?: UiLibButtonI;
    cta?: UiLibButtonI;
    socialItems?: UiLibSocialItemsI[];
}
