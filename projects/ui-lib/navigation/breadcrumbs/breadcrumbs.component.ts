import { ChangeDetectionStrategy, Component, Input, signal } from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';

/**
 * Ruta hasta la página actual. La última miga es la página actual
 * (`aria-current="page"`, sin enlace). Con más de `maxItems`, las intermedias se
 * recogen en un botón "…" que las despliega.
 */
@Component({
    selector: 'lib-breadcrumbs',
    imports: [LinkTypeDirective],
    template: `
        @if (items.length) {
            <nav class="breadcrumbs" [attr.aria-label]="label">
                <ol class="breadcrumbs__list">
                    @for (item of visible; track $index; let last = $last) {
                        <li class="breadcrumbs__item">
                            @if (item === null) {
                                <button type="button" class="breadcrumbs__more" [attr.aria-label]="expandLabel" (click)="expanded.set(true)">…</button>
                            } @else if (last) {
                                <span class="breadcrumbs__current" aria-current="page">{{ item.label }}</span>
                            } @else {
                                <a class="breadcrumbs__link" [href]="item.url" [linkType]="item.linkType">{{ item.label }}</a>
                            }
                        </li>
                    }
                </ol>
            </nav>
        }
    `,
    styleUrl: './breadcrumbs.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BreadcrumbsComponent {
    @Input() items: UiLibButtonI[] = [];
    /** A partir de cuántas migas se recogen las intermedias. */
    @Input() maxItems = 4;
    @Input() label = 'Migas de pan';
    @Input() expandLabel = 'Mostrar la ruta completa';

    readonly expanded = signal(false);

    /** `null` marca el hueco de las migas recogidas. */
    get visible(): (UiLibButtonI | null)[] {
        const items = this.items ?? [];
        if (this.expanded() || items.length <= this.maxItems) return items;
        return [items[0], null, ...items.slice(-2)];
    }
}
