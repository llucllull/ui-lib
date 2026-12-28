import { mapButtons } from '@lluc_llull/ui-lib/utils';
import { ComponentMapperFn } from './types';

export const mapCtaFooter: ComponentMapperFn = (props) => ({
    title: props?.texts?.title,
    legal: props?.texts?.legal,
    wordmark: props?.texts?.wordmark,
    actions: mapButtons(props?.buttons),
    columns: (props?.columns ?? []).map((column: any) => ({
        title: column?.texts?.title,
        items: mapButtons(column?.buttons),
    })),
});
