import { mapButtons } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

const TONES = ['highlight', 'primary', 'dark', 'surface'];
const SIZES = ['regular', 'wide', 'tall'];

export const mapBentoGrid: ComponentMapperFn = (props) => ({
    title: props?.texts?.title,
    items: (props?.items ?? []).map((item: any) => ({
        value: item?.texts?.value ?? item?.texts?.title ?? '',
        text: item?.texts?.text,
        tone: TONES.includes(item?.tone) ? item.tone : 'surface',
        size: SIZES.includes(item?.size) ? item.size : 'regular',
        button: mapButtons(item?.buttons)[0],
    })),
});
