import { mapButtons } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapFeatureGrid: ComponentMapperFn = (props) => ({
    pretitle: props?.texts?.pretitle,
    button: mapButtons(props?.buttons)[0],
    items: (props?.items ?? []).map((item: any) => ({
        icon: item?.icon || undefined,
        title: item?.texts?.title ?? '',
        text: item?.texts?.text,
        tag: item?.texts?.tag,
        link: mapButtons(item?.buttons)[0],
    })),
});
