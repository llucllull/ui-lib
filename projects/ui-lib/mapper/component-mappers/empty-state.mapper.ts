import { mapButtons } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapEmptyState: ComponentMapperFn = (props) => ({
    icon: props?.icon || 'inbox',
    title: props?.texts?.title ?? '',
    text: props?.texts?.text,
    button: mapButtons(props?.buttons)[0],
});
