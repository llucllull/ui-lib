import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { FeatureGridItemI } from './feature-grid.interface';

/**
 * Rejilla de características (icono + texto) separadas por líneas verticales,
 * con una etiqueta opcional en cada una y un enlace general en la cabecera.
 */
@Component({
    selector: 'lib-feature-grid',
    imports: [LinkTypeDirective, UiIconComponent],
    templateUrl: './feature-grid.component.html',
    styleUrl: './feature-grid.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class FeatureGridComponent {
    @Input() pretitle?: string;
    @Input() button?: UiLibButtonI;
    @Input() items?: FeatureGridItemI[];
}
