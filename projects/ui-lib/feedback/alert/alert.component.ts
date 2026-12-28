import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { UI_LIB_FEEDBACK_ICONS, UiLibFeedbackVariant } from '@lluc_llull/ui-lib/interfaces';

/**
 * Mensaje en línea con el estado de algo. `error` y `warning` se anuncian al
 * momento (`role="alert"`); `info` y `success` esperan a que el lector termine
 * (`role="status"`). Admite contenido proyectado debajo del texto.
 */
@Component({
    selector: 'lib-alert',
    imports: [UiIconComponent],
    template: `
        @if (visible()) {
            <div class="alert" [attr.data-variant]="variant" [attr.role]="variant === 'error' || variant === 'warning' ? 'alert' : 'status'">
                <ui-icon class="alert__icon" [name]="icon || icons[variant]" [size]="20" color="currentColor"></ui-icon>
                <div class="alert__body">
                    @if (title) {
                        <p class="alert__title">{{ title }}</p>
                    }
                    @if (text) {
                        <p class="alert__text">{{ text }}</p>
                    }
                    <ng-content></ng-content>
                </div>
                @if (dismissible) {
                    <button type="button" class="alert__close" [attr.aria-label]="dismissLabel" (click)="dismiss()">
                        <ui-icon name="x" [size]="18" color="currentColor"></ui-icon>
                    </button>
                }
            </div>
        }
    `,
    styleUrl: './alert.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertComponent {
    @Input() variant: UiLibFeedbackVariant = 'info';
    @Input() title?: string;
    @Input() text?: string;
    /** Sustituye el icono por defecto del estado. */
    @Input() icon?: string;
    @Input() dismissible = false;
    @Input() dismissLabel = 'Cerrar aviso';
    @Output() dismissed = new EventEmitter<void>();

    readonly icons = UI_LIB_FEEDBACK_ICONS;
    readonly visible = signal(true);

    dismiss(): void {
        this.visible.set(false);
        this.dismissed.emit();
    }
}
