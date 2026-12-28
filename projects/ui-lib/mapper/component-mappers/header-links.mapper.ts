import { UiLibNavItemsI } from '@lluc_llull/ui-lib/interfaces';
import { mapButtons } from '@lluc_llull/ui-lib/utils';
import { mapNavModal } from './nav-modal.mapper';

/**
 * Enlaces de los headers. Acepta el objeto `navigation` (slugs + idioma, como
 * HeaderClear) o una lista `links` de botones del CMS, con `children` opcionales.
 */
export const mapHeaderLinks = (props: any): UiLibNavItemsI[] => {
    if (props?.navigation) return mapNavModal(props.navigation, props?.lang || 'es');
    if (!Array.isArray(props?.links)) return [];

    return props.links
        .filter((link: any) => link && typeof link === 'object')
        .map((link: any) => {
            const [button] = mapButtons([link]);
            return {
                ...button,
                name: button.label,
                children: mapButtons(link.children),
            };
        });
};
