export interface ProgressBarI {
    value?: number | null;
    max?: number;
    label: string;
    showValue?: boolean;
    segments?: number;
}
