import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { UI_LIB_FEEDBACK_ICONS } from '@lluc_llull/ui-lib/interfaces';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { ToastI, ToastPosition } from './toast.interface';
import { ToastService } from './toast.service';

/**
 * Pinta los toasts de `ToastService`. Ponlo una vez en el layout. La lista es una
 * región `aria-live` que existe desde el principio, así los lectores de pantalla
 * anuncian cada toast nuevo.
 */
@Component({
    selector: 'lib-toast-container',
    imports: [UiIconComponent],
    template: `
        <ol class="toasts" [attr.data-position]="position" [attr.aria-label]="regionLabel" aria-live="polite" aria-relevant="additions">
            @for (toast of service.toasts(); track toast.id) {
                <li
                    class="toast"
                    [attr.data-variant]="toast.variant"
                    [class.is-leaving]="toast.leaving"
                    [attr.role]="toast.variant === 'error' ? 'alert' : null"
                    (mouseenter)="service.pause(toast.id)"
                    (mouseleave)="service.resume(toast.id)"
                    (focusin)="service.pause(toast.id)"
                    (focusout)="service.resume(toast.id)"
                >
                    <ui-icon class="toast__icon" [name]="icons[toast.variant]" [size]="18" color="currentColor"></ui-icon>
                    <div class="toast__body">
                        @if (toast.title) {
                            <p class="toast__title">{{ toast.title }}</p>
                        }
                        <p class="toast__text">{{ toast.text }}</p>
                    </div>
                    @if (toast.action) {
                        <button type="button" class="toast__action" (click)="runAction(toast)">{{ toast.action.label }}</button>
                    }
                    <button type="button" class="toast__close" [attr.aria-label]="closeLabel" (click)="service.dismiss(toast.id)">
                        <ui-icon name="x" [size]="16" color="currentColor"></ui-icon>
                    </button>
                    @if (toast.duration > 0) {
                        <span class="toast__timer" [style.animation-duration.ms]="toast.duration" aria-hidden="true"></span>
                    }
                </li>
            }
        </ol>
    `,
    styleUrl: './toast.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastContainerComponent {
    @Input() position: ToastPosition = 'bottom-right';
    @Input() regionLabel = 'Notificaciones';
    @Input() closeLabel = 'Cerrar notificación';

    readonly icons = UI_LIB_FEEDBACK_ICONS;

    constructor(readonly service: ToastService) {}

    runAction(toast: ToastI): void {
        toast.action?.handler();
        this.service.dismiss(toast.id);
    }
}
