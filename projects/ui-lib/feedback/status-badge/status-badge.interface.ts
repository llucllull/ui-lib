export type StatusBadgeStatus = 'neutral' | 'info' | 'success' | 'warning' | 'error';

export interface StatusBadgeI {
    status?: StatusBadgeStatus;
    label: string;
    live?: boolean;
}
