import { mapButtons, mapImage } from '@lluc_llull/ui-lib/utils';
import { mapHeaderLinks } from './header-links.mapper';
import { mapSocialLinks } from './nav-modal.mapper';
import { ComponentMapperFn } from './types';

export const mapHeaderMinimal: ComponentMapperFn = (props, cdn) => ({
    logo: mapImage(props?.logo, cdn) ?? undefined,
    logoDark: mapImage(props?.logoDark, cdn) ?? undefined,
    logoText: props?.texts?.title,
    homeLink: mapButtons([props?.home])[0],
    navItems: mapHeaderLinks(props),
    socialItems: mapSocialLinks(props?.navigation),
    ...(props?.texts?.menu ? { menuLabel: props.texts.menu } : {}),
});
