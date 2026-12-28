import { mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapImageScroll: ComponentMapperFn = (props, cdn) => ({
    title: props?.texts?.title,
    intro: props?.texts?.text,
    items: (props?.items ?? []).map((item: any) => ({
        title: item?.texts?.title ?? '',
        text: item?.texts?.text,
        image: mapImage(item?.multimedia?.image, cdn) ?? undefined,
    })),
});
