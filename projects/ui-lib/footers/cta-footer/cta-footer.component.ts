import { isPlatformBrowser } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    Inject,
    Input,
    OnChanges,
    OnDestroy,
    PLATFORM_ID,
    ViewChild,
} from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI } from '@lluc_llull/ui-lib/interfaces';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { CtaFooterColumnI } from './cta-footer.interface';

/**
 * Footer de cierre con llamada a la acción: una frase grande con sus acciones,
 * columnas de enlaces y un nombre gigante que ocupa todo el ancho y queda
 * cortado por el borde inferior.
 */
@Component({
    selector: 'lib-cta-footer',
    imports: [LinkTypeDirective, UiIconComponent],
    templateUrl: './cta-footer.component.html',
    styleUrl: './cta-footer.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        style: 'display: contents',
    },
})
export class CtaFooterComponent implements AfterViewInit, OnChanges, OnDestroy {
    /** Frase principal. Los saltos de línea (`\n`) se respetan. */
    @Input() title?: string;
    /** La primera acción se pinta como botón; el resto, como enlaces. */
    @Input() actions?: UiLibButtonI[];
    /** Hasta cuatro columnas de enlaces. */
    @Input() columns?: CtaFooterColumnI[];
    /** Línea legal o de créditos bajo las acciones. */
    @Input() legal?: string;
    /** Texto gigante del cierre. Se ajusta al ancho disponible. */
    @Input() wordmark?: string;

    @ViewChild('wordmarkEl') private wordmarkEl?: ElementRef<HTMLElement>;

    private resizeObserver?: ResizeObserver;
    private readonly isBrowser: boolean;

    constructor(@Inject(PLATFORM_ID) platformId: object) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    get primaryAction(): UiLibButtonI | undefined {
        return this.actions?.[0];
    }

    get secondaryActions(): UiLibButtonI[] {
        return this.actions?.slice(1) ?? [];
    }

    ngAfterViewInit(): void {
        if (!this.isBrowser || !this.wordmarkEl) return;

        const host = this.wordmarkEl.nativeElement.parentElement;
        if (host && typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(() => this.fitWordmark());
            this.resizeObserver.observe(host);
        }

        document.fonts?.ready.then(() => this.fitWordmark());
        this.fitWordmark();
    }

    ngOnChanges(): void {
        if (this.isBrowser) requestAnimationFrame(() => this.fitWordmark());
    }

    ngOnDestroy(): void {
        this.resizeObserver?.disconnect();
    }

    /** Escala la fuente para que el texto ocupe exactamente el ancho del contenedor. */
    fitWordmark(): void {
        const el = this.wordmarkEl?.nativeElement;
        const container = el?.parentElement;
        if (!el || !container) return;

        el.style.fontSize = '100px';
        const textWidth = el.scrollWidth;
        const available = container.clientWidth;
        if (!textWidth || !available) return;

        el.style.fontSize = `${Math.floor((available / textWidth) * 100 * 100) / 100}px`;
    }
}
