export type LoaderVariant = 'squares' | 'dots' | 'bar' | 'counter';
export type LoaderSize = 'sm' | 'md' | 'lg';

export interface LoaderI {
    variant?: LoaderVariant;
    label?: string;
    size?: LoaderSize;
    progress?: number | null;
    loading?: boolean;
    fullscreen?: boolean;
}
