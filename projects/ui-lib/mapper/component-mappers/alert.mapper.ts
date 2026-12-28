import { ComponentMapperFn } from './types';

const VARIANTS = ['info', 'success', 'warning', 'error'];

export const mapAlert: ComponentMapperFn = (props) => ({
    variant: VARIANTS.includes(props?.variant) ? props.variant : 'info',
    title: props?.texts?.title,
    text: props?.texts?.text,
    dismissible: !!props?.dismissible,
});
