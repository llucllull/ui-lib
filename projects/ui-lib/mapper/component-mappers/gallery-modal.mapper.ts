import { mapImageOrGallery } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapGalleryModal: ComponentMapperFn = (props, cdn) => ({
    images: mapImageOrGallery(props?.multimedia?.images, cdn),
    startIndex: Number(props?.startIndex) || 0,
});
