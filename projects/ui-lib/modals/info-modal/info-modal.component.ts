import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FocusTrapDirective, LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';

let nextId = 0;

/**
 * Diálogo de información sobre la página: título, texto y hasta dos acciones.
 * Escape, el botón de cerrar y el clic fuera emiten `close`; cuando termina la
 * animación de salida (`closing = true`) emite `closed` para desmontarlo.
 */
@Component({
    selector: 'lib-info-modal',
    imports: [UiIconComponent, LinkTypeDirective, FocusTrapDirective],
    templateUrl: './info-modal.component.html',
    styleUrl: './info-modal.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[class.is-closing]': 'closing',
    },
})
export class InfoModalComponent {
    @Input() title?: string;
    /** Admite HTML básico. */
    @Input() text?: string;
    /** Icono de ui-icon junto al título. */
    @Input() icon?: string;
    /** La primera es la acción principal. */
    @Input() actions?: UiLibButtonI[];
    @Input() closing = false;
    @Input() closeLabel = 'Cerrar';

    @Output() close = new EventEmitter<void>();
    @Output() closed = new EventEmitter<void>();
    @Output() action = new EventEmitter<UiLibButtonI>();

    readonly titleId = `info-modal-title-${nextId++}`;

    onPanelTransitionEnd(event: TransitionEvent): void {
        if (this.closing && event.target === event.currentTarget && event.propertyName === 'opacity') {
            this.closed.emit();
        }
    }
}
