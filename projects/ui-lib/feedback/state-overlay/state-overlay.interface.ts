export type OverlayState = 'idle' | 'loading' | 'error' | 'empty' | 'success';

export interface StateOverlayLabelsI {
    loading: string;
    error: string;
    empty: string;
    success: string;
    retry: string;
}
