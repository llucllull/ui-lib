import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ScrollTextRevealDirective } from '@lluc_llull/ui-lib/directives';

/**
 * Bloque de texto grande. Con `reveal`, las letras pasan de gris al color del
 * texto a medida que se hace scroll. La variante `quote` lo convierte en una cita
 * con autor.
 */
@Component({
    selector: 'lib-text-block',
    imports: [ScrollTextRevealDirective],
    templateUrl: './text-block.component.html',
    styleUrl: './text-block.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class TextBlockComponent {
    @Input() text?: string;
    @Input() author?: string;
    @Input() role?: string;
    @Input() variant: 'text' | 'quote' = 'text';
    /** Revela el texto con el scroll. Si es false, se muestra entero. */
    @Input() reveal = true;
}
