import { mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapVideoModal: ComponentMapperFn = (props, cdn) => ({
    url: props?.multimedia?.video?.url ?? props?.url,
    title: props?.texts?.title,
    poster: mapImage(props?.multimedia?.image, cdn) ?? undefined,
});
