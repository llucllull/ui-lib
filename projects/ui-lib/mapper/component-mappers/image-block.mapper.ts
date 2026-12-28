import { mapImage } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

const TONES = ['surface', 'highlight', 'primary', 'dark'];

export const mapImageBlock: ComponentMapperFn = (props, cdn) => ({
    items: (props?.items ?? []).map((item: any) => ({
        value: item?.texts?.value,
        suffix: item?.texts?.suffix,
        text: item?.texts?.text,
        image: mapImage(item?.multimedia?.image, cdn) ?? undefined,
        tone: TONES.includes(item?.tone) ? item.tone : 'surface',
    })),
});
