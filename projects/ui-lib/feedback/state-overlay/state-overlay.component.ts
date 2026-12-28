import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { OverlayState, StateOverlayLabelsI } from './state-overlay.interface';

const DEFAULT_LABELS: StateOverlayLabelsI = {
    loading: 'Cargando…',
    error: 'No se han podido cargar los datos.',
    empty: 'Todavía no hay nada aquí.',
    success: 'Guardado',
    retry: 'Reintentar',
};

const ICONS: Record<Exclude<OverlayState, 'idle' | 'loading'>, string> = {
    error: 'circle-alert',
    empty: 'inbox',
    success: 'circle-check',
};

/**
 * Pone un estado (cargando, error, vacío, guardado) encima del contenido sin
 * quitarlo, para que la página no salte. Mientras hay estado, el contenido queda
 * atenuado e inactivo (`inert`) y el contenedor marca `aria-busy` al cargar.
 */
@Component({
    selector: 'lib-state-overlay',
    imports: [UiIconComponent],
    template: `
        <div class="state-overlay" [attr.aria-busy]="state === 'loading'">
            <div class="state-overlay__content" [class.is-covered]="state !== 'idle'" [attr.inert]="state !== 'idle' ? '' : null">
                <ng-content></ng-content>
            </div>
            @if (state !== 'idle') {
                <div class="state-overlay__layer" [attr.data-state]="state" [attr.role]="state === 'error' ? 'alert' : 'status'">
                    <div class="state-overlay__panel">
                        @if (state === 'loading') {
                            <span class="state-overlay__spinner" aria-hidden="true"><span></span><span></span><span></span></span>
                        } @else {
                            <ui-icon class="state-overlay__icon" [name]="icons[state]" [size]="22" color="currentColor"></ui-icon>
                        }
                        <p class="state-overlay__message">{{ message || labelsFor[state] }}</p>
                        @if (state === 'error') {
                            <button type="button" class="state-overlay__retry" (click)="retry.emit()">{{ labelsFor.retry }}</button>
                        }
                    </div>
                </div>
            }
        </div>
    `,
    styleUrl: './state-overlay.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StateOverlayComponent {
    @Input() state: OverlayState = 'idle';
    /** Sustituye el texto por defecto del estado actual. */
    @Input() message?: string;
    @Input() labels: Partial<StateOverlayLabelsI> = {};
    @Output() retry = new EventEmitter<void>();

    readonly icons = ICONS;

    get labelsFor(): StateOverlayLabelsI {
        return { ...DEFAULT_LABELS, ...this.labels };
    }
}
