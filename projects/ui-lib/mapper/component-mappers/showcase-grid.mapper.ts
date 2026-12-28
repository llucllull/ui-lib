import { mapButtons, mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapShowcaseGrid: ComponentMapperFn = (props, cdn) => ({
    title: props?.texts?.title,
    button: mapButtons(props?.buttons)[0],
    items: (props?.items ?? [])
        .map((item: any) => ({
            title: item?.texts?.title ?? '',
            text: item?.texts?.text,
            meta: item?.texts?.meta,
            image: mapImage(item?.multimedia?.image, cdn),
            link: mapButtons(item?.buttons)[0],
        }))
        // sin imagen la tarjeta no tiene sentido en esta rejilla
        .filter((item: any) => !!item.image),
});
