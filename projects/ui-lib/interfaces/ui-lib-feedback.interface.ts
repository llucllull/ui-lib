/** Estados que comparten los componentes de feedback (alert, toast, snackbar…). */
export type UiLibFeedbackVariant = 'info' | 'success' | 'warning' | 'error';

/** Icono por defecto de cada estado. */
export const UI_LIB_FEEDBACK_ICONS: Record<UiLibFeedbackVariant, string> = {
    info: 'info',
    success: 'circle-check',
    warning: 'triangle-alert',
    error: 'circle-alert',
};
