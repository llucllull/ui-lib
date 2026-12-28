import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { StatusBadgeStatus } from './status-badge.interface';

/**
 * Etiqueta corta de estado: un cuadrado de color y el texto. Con `live` el
 * cuadrado late, para estados que están pasando ahora (en directo, desplegando…).
 * El estado se comunica con el texto, no solo con el color.
 */
@Component({
    selector: 'lib-status-badge',
    template: `
        <span class="status-badge" [attr.data-status]="status" [class.is-live]="live">
            <span class="status-badge__dot" aria-hidden="true"></span>
            {{ label }}
        </span>
    `,
    styleUrl: './status-badge.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatusBadgeComponent {
    @Input() status: StatusBadgeStatus = 'neutral';
    @Input({ required: true }) label!: string;
    @Input() live = false;
}
