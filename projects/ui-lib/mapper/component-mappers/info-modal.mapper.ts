import { mapButtons } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapInfoModal: ComponentMapperFn = (props) => ({
    title: props?.texts?.title,
    text: props?.texts?.text,
    icon: props?.icon || undefined,
    actions: mapButtons(props?.buttons),
});
