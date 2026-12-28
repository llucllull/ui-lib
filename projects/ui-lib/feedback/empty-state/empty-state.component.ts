import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';

/**
 * Lo que se ve cuando una lista o búsqueda no tiene resultados: dice qué pasa y
 * qué hacer. La acción puede ser un enlace (`button`) o un botón (`actionLabel` +
 * `action`).
 */
@Component({
    selector: 'lib-empty-state',
    imports: [LinkTypeDirective, UiIconComponent],
    template: `
        <div class="empty-state" [class.is-compact]="compact">
            <span class="empty-state__icon" aria-hidden="true">
                <ui-icon [name]="icon" [size]="compact ? 22 : 30" color="currentColor"></ui-icon>
            </span>
            <h2 class="empty-state__title">{{ title }}</h2>
            @if (text) {
                <p class="empty-state__text">{{ text }}</p>
            }
            @if (button?.url) {
                <a class="empty-state__button" [href]="button!.url" [linkType]="button!.linkType">{{ button!.label }}</a>
            } @else if (actionLabel) {
                <button type="button" class="empty-state__button" (click)="action.emit()">{{ actionLabel }}</button>
            }
        </div>
    `,
    styleUrl: './empty-state.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyStateComponent {
    @Input() icon = 'inbox';
    @Input({ required: true }) title!: string;
    @Input() text?: string;
    @Input() button?: UiLibButtonI;
    @Input() actionLabel?: string;
    /** Versión pequeña para dentro de tarjetas o tablas. */
    @Input() compact = false;
    @Output() action = new EventEmitter<void>();
}
