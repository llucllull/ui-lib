import { UiLibButtonI, UiLibImageI, UiLibNavItemsI, UiLibSocialItemsI } from '@lluc_llull/ui-lib/interfaces';

export interface HeaderMinimalI {
    logo?: UiLibImageI;
    logoDark?: UiLibImageI;
    logoText?: string;
    homeLink?: UiLibButtonI;
    navItems?: UiLibNavItemsI[];
    socialItems?: UiLibSocialItemsI[];
}
