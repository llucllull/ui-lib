import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CountUpDirective, LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { BentoItemI } from './bento-grid.interface';

/**
 * Cifras en tarjetas de colores y tamaños distintos. Los números cuentan desde 0
 * al entrar en pantalla. `wide` ocupa dos columnas y pone el texto al lado;
 * `tall` ocupa dos filas y admite un botón.
 */
@Component({
    selector: 'lib-bento-grid',
    imports: [CountUpDirective, LinkTypeDirective],
    templateUrl: './bento-grid.component.html',
    styleUrl: './bento-grid.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class BentoGridComponent {
    @Input() title?: string;
    @Input() items?: BentoItemI[];
}
