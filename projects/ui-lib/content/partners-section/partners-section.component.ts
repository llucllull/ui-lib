import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { UiImageComponent } from '@lluc_llull/ui-lib/shared';
import { PartnerI } from './partners-section.interface';

/**
 * Logos de clientes o colaboradores, en rejilla con líneas o en una cinta que se
 * desplaza sola (se para al pasar el ratón y queda quieta con movimiento reducido).
 * Los logos se ven en gris y recuperan su color al pasar por encima.
 */
@Component({
    selector: 'lib-partners-section',
    imports: [NgTemplateOutlet, UiImageComponent],
    templateUrl: './partners-section.component.html',
    styleUrl: './partners-section.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class PartnersSectionComponent {
    @Input() title?: string;
    @Input() text?: string;
    @Input() partners?: PartnerI[];
    @Input() variant: 'grid' | 'marquee' = 'grid';
    /** Invierte los logos en el tema oscuro. Útil para logos monocromos oscuros. */
    @Input() invertOnDark = true;
}
