import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';
import { UiImageComponent } from '@lluc_llull/ui-lib/shared';
import { ShowcaseItemI } from './showcase-grid.interface';

/**
 * Rejilla de proyectos en dos columnas desiguales (7 + 5) que se alternan, con la
 * columna estrecha desplazada hacia abajo. Toda la tarjeta es clicable si tiene enlace.
 */
@Component({
    selector: 'lib-showcase-grid',
    imports: [LinkTypeDirective, UiImageComponent],
    templateUrl: './showcase-grid.component.html',
    styleUrl: './showcase-grid.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class ShowcaseGridComponent {
    @Input() title?: string;
    @Input() button?: UiLibButtonI;
    @Input() items?: ShowcaseItemI[];
}
