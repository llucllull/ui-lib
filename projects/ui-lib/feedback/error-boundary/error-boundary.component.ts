import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';

/**
 * Envuelve una parte de la página. Mientras `error` esté vacío muestra el
 * contenido; si llega un error, lo sustituye por un aviso con botón de reintentar
 * para que el fallo no rompa el resto de la página.
 *
 * Angular no tiene error boundaries como React: el padre captura el error (en el
 * `subscribe`, en un `resource`…) y lo pasa por `error`.
 */
@Component({
    selector: 'lib-error-boundary',
    imports: [UiIconComponent],
    template: `
        @if (hasError) {
            <div class="error-boundary" role="alert">
                <ui-icon class="error-boundary__icon" name="circle-alert" [size]="22" color="currentColor"></ui-icon>
                <div class="error-boundary__body">
                    <p class="error-boundary__title">{{ title }}</p>
                    @if (text) {
                        <p class="error-boundary__text">{{ text }}</p>
                    }
                    <div class="error-boundary__actions">
                        <button type="button" class="error-boundary__retry" (click)="retry.emit()">
                            <ui-icon name="refresh-cw" [size]="16" color="currentColor"></ui-icon>
                            {{ retryLabel }}
                        </button>
                        @if (showDetails && message) {
                            <details class="error-boundary__details">
                                <summary>{{ detailsLabel }}</summary>
                                <pre>{{ message }}</pre>
                            </details>
                        }
                    </div>
                </div>
            </div>
        } @else {
            <ng-content></ng-content>
        }
    `,
    styleUrl: './error-boundary.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorBoundaryComponent {
    /** Cualquier valor que no sea null, undefined ni false cuenta como error. */
    @Input() error: unknown = null;
    @Input() title = 'No se ha podido cargar esta sección';
    @Input() text? = 'El resto de la página sigue funcionando. Prueba otra vez en unos segundos.';
    @Input() retryLabel = 'Reintentar';
    /** Muestra el mensaje técnico en un desplegable. Útil en desarrollo. */
    @Input() showDetails = false;
    @Input() detailsLabel = 'Detalles técnicos';
    @Output() retry = new EventEmitter<void>();

    get hasError(): boolean {
        return this.error !== null && this.error !== undefined && this.error !== false;
    }

    get message(): string {
        const error = this.error;
        if (error instanceof Error) return error.message;
        if (typeof error === 'string') return error;
        if (error && typeof error === 'object' && 'message' in error) return String((error as { message: unknown }).message);
        return '';
    }
}
