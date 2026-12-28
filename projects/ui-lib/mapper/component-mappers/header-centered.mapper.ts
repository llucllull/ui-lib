import { mapButtons, mapImage } from '@lluc_llull/ui-lib/utils';
import { mapHeaderLinks } from './header-links.mapper';
import { mapSocialLinks } from './nav-modal.mapper';
import { ComponentMapperFn } from './types';

export const mapHeaderCentered: ComponentMapperFn = (props, cdn) => ({
    logo: mapImage(props?.logo, cdn) ?? undefined,
    logoDark: mapImage(props?.logoDark, cdn) ?? undefined,
    logoText: props?.texts?.title,
    homeLink: mapButtons([props?.home])[0],
    navItems: mapHeaderLinks(props),
    secondaryAction: mapButtons([props?.secondary])[0],
    cta: mapButtons([props?.cta])[0],
    socialItems: mapSocialLinks(props?.navigation),
});
