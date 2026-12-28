import { mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapPartnersSection: ComponentMapperFn = (props, cdn) => ({
    title: props?.texts?.title,
    text: props?.texts?.text,
    variant: props?.variant === 'marquee' ? 'marquee' : 'grid',
    partners: (props?.items ?? [])
        .map((item: any) => ({
            name: item?.texts?.title ?? item?.multimedia?.image?.alt ?? '',
            image: mapImage(item?.multimedia?.image, cdn),
            url: item?.url || undefined,
        }))
        .filter((partner: any) => !!partner.image),
});
