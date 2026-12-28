import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HighlightDirective, ScrollRevealDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';
import { UiImageComponent } from '@lluc_llull/ui-lib/shared';
import { TimelineEntryI } from './timeline-item.interface';

/**
 * Una entrada de la línea temporal: periodo, cargo con un subrayado de rotulador,
 * empresa y descripción. Se puede usar suelta o dentro de `lib-timeline`.
 */
@Component({
    selector: 'lib-timeline-item',
    imports: [HighlightDirective],
    template: `
        @if (period) {
            <p class="timeline-item__period">{{ period }}</p>
        }
        <div class="timeline-item__body">
            <h3 class="timeline-item__title">
                <span [highlight]="'var(--timeline-marker, var(--content-highlight))'" [highlightThickness]="32">
                    {{ title }}@if (subtitle) {<span class="timeline-item__subtitle"> · {{ subtitle }}</span>}
                </span>
            </h3>
            @if (text) {
                <p class="timeline-item__text">{{ text }}</p>
            }
        </div>
    `,
    styleUrl: './timeline-item.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: 'timeline-item' },
})
export class TimelineItemComponent {
    @Input() period?: string;
    @Input({ required: true }) title!: string;
    @Input() subtitle?: string;
    @Input() text?: string;
}

/**
 * Sección de trayectoria: título, una imagen o ilustración fija a la izquierda y
 * la lista de entradas a la derecha. `highlight` usa el color de acento como fondo.
 */
@Component({
    selector: 'lib-timeline',
    imports: [TimelineItemComponent, UiImageComponent, ScrollRevealDirective],
    templateUrl: './timeline.component.html',
    styleUrl: './timeline.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class TimelineComponent {
    @Input() title?: string;
    @Input() image?: UiLibImageI;
    @Input() items?: TimelineEntryI[];
    @Input() variant: 'highlight' | 'plain' = 'highlight';
}
