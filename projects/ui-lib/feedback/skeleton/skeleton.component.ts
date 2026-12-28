import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { SkeletonVariant } from './skeleton.interface';

/**
 * Hueco con la forma del contenido que todavía no ha llegado. Es decorativo
 * (`aria-hidden`): marca el contenedor con `aria-busy="true"` mientras carga.
 */
@Component({
    selector: 'lib-skeleton',
    template: `
        @switch (variant) {
            @case ('text') {
                <span class="skeleton__lines">
                    @for (line of lineList; track $index; let last = $last) {
                        <span class="skeleton is-line" [style.width]="last && lines > 1 ? '62%' : width"></span>
                    }
                </span>
            }
            @case ('card') {
                <span class="skeleton__card">
                    <span class="skeleton is-media"></span>
                    <span class="skeleton is-line is-title"></span>
                    <span class="skeleton is-line"></span>
                    <span class="skeleton is-line" style="width: 70%"></span>
                </span>
            }
            @default {
                <span class="skeleton" [class.is-circle]="variant === 'circle'" [style.width]="width" [style.height]="height"></span>
            }
        }
    `,
    styleUrl: './skeleton.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { 'aria-hidden': 'true' },
})
export class SkeletonComponent {
    @Input() variant: SkeletonVariant = 'text';
    /** Líneas para `text`; la última es más corta. */
    @Input() lines = 3;
    @Input() width = '100%';
    @Input() height = '8rem';

    get lineList(): number[] {
        return Array.from({ length: Math.max(1, this.lines) }, (_, i) => i);
    }
}
