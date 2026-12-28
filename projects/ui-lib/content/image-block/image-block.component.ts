import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CountUpDirective } from '@lluc_llull/ui-lib/directives';
import { UiImageComponent } from '@lluc_llull/ui-lib/shared';
import { ImageBlockItemI } from './image-block.interface';

/**
 * Mosaico editorial que mezcla tarjetas de texto con una cifra grande y tarjetas
 * de imagen. Los seis primeros elementos siguen una composición asimétrica fija;
 * a partir del séptimo se colocan en filas normales.
 */
@Component({
    selector: 'lib-image-block',
    imports: [CountUpDirective, UiImageComponent],
    templateUrl: './image-block.component.html',
    styleUrl: './image-block.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class ImageBlockComponent {
    @Input() items?: ImageBlockItemI[];
}
