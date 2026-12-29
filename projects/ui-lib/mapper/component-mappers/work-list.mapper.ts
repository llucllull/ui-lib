import { mapButtons, mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapWorkList: ComponentMapperFn = (props, cdn) => ({
    title: props?.texts?.title,
    intro: props?.texts?.text,
    items: (props?.items ?? []).map((item: any) => ({
        title: item?.texts?.title ?? '',
        meta: item?.texts?.meta,
        text: item?.texts?.text,
        link: mapButtons(item?.buttons)[0],
        image: mapImage(item?.multimedia?.image, cdn) ?? undefined,
    })),
});
