import { mapButtons } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapBreadcrumbs: ComponentMapperFn = (props) => ({
    items: mapButtons(props?.items ?? props?.buttons ?? []),
});
