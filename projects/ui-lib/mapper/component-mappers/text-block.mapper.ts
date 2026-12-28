import { ComponentMapperFn } from './types';

export const mapTextBlock: ComponentMapperFn = (props) => ({
    text: props?.texts?.text,
    author: props?.texts?.author,
    role: props?.texts?.role,
    variant: props?.variant === 'quote' ? 'quote' : 'text',
    reveal: props?.reveal !== false,
});
