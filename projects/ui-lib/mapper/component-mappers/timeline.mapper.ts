import { mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapTimeline: ComponentMapperFn = (props, cdn) => ({
    title: props?.texts?.title,
    image: mapImage(props?.multimedia?.image, cdn) ?? undefined,
    variant: props?.variant === 'plain' ? 'plain' : 'highlight',
    items: (props?.items ?? []).map((item: any) => ({
        period: item?.texts?.period ?? item?.period,
        title: item?.texts?.title ?? item?.title ?? '',
        subtitle: item?.texts?.subtitle ?? item?.subtitle,
        text: item?.texts?.text ?? item?.text,
    })),
});
