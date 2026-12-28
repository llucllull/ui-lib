import { mapButtons, mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapCaosScroll: ComponentMapperFn = (props, cdn) => {
    const [button, link] = mapButtons(props?.buttons);
    return {
        title: props?.texts?.title,
        text: props?.texts?.text,
        button,
        link,
        images: (props?.multimedia?.gallery ?? []).map((image: any) => mapImage(image, cdn)).filter(Boolean),
    };
};
