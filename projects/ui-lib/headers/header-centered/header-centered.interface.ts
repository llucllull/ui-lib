import { UiLibButtonI, UiLibImageI, UiLibNavItemsI, UiLibSocialItemsI } from '@lluc_llull/ui-lib/interfaces';

export interface HeaderCenteredI {
    logo?: UiLibImageI;
    logoDark?: UiLibImageI;
    logoText?: string;
    homeLink?: UiLibButtonI;
    navItems?: UiLibNavItemsI[];
    secondaryAction?: UiLibButtonI;
    cta?: UiLibButtonI;
    socialItems?: UiLibSocialItemsI[];
}
