import { isPlatformBrowser } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    Inject,
    Input,
    NgZone,
    OnDestroy,
    PLATFORM_ID,
    ViewChild,
} from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI, UiLibImageI } from '@lluc_llull/ui-lib/interfaces';
import { UiImageComponent } from '@lluc_llull/ui-lib/shared';

interface CaosSlot {
    /** posición en escritorio (% de la sección) y ancho en rem */
    x: number;
    y: number;
    w: number;
    /** posición en móvil (% de la sección) */
    mx: number;
    my: number;
    /** desplazamiento vertical máximo en px durante el scroll; negativo sube */
    speed: number;
}

/** Huecos repartidos alrededor del titular central, de fuera hacia dentro. */
export const CAOS_SLOTS: readonly CaosSlot[] = [
    { x: 3, y: 9, w: 12, mx: -6, my: 3, speed: 110 },
    { x: 55, y: 2, w: 10, mx: 64, my: 1, speed: -70 },
    { x: 86, y: 14, w: 11, mx: 72, my: 25, speed: 150 },
    { x: 8, y: 50, w: 10, mx: -8, my: 70, speed: -120 },
    { x: 27, y: 80, w: 9, mx: 30, my: 88, speed: 80 },
    { x: 61, y: 50, w: 9, mx: 70, my: 80, speed: 50 },
    { x: 74, y: 74, w: 10, mx: 0, my: 0, speed: -90 },
    { x: 89, y: 60, w: 10, mx: 0, my: 0, speed: 130 },
    { x: 49, y: 92, w: 9, mx: 0, my: 0, speed: -50 },
    { x: 30, y: 6, w: 8, mx: 0, my: 0, speed: -140 },
];

/**
 * Titular central con imágenes desordenadas alrededor que se mueven a distintas
 * velocidades al hacer scroll. Con movimiento reducido las imágenes se quedan quietas.
 */
@Component({
    selector: 'lib-caos-scroll',
    imports: [LinkTypeDirective, UiImageComponent],
    templateUrl: './caos-scroll.component.html',
    styleUrl: './caos-scroll.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class CaosScrollComponent implements AfterViewInit, OnDestroy {
    @Input() title?: string;
    @Input() text?: string;
    @Input() button?: UiLibButtonI;
    @Input() link?: UiLibButtonI;
    @Input() images?: UiLibImageI[];

    @ViewChild('section') private section?: ElementRef<HTMLElement>;

    readonly slots = CAOS_SLOTS;
    private observer?: IntersectionObserver;
    private frame: number | null = null;
    private listening = false;
    private readonly onScroll = () => this.schedule();

    constructor(
        @Inject(PLATFORM_ID) private readonly platformId: object,
        private readonly zone: NgZone,
    ) {}

    get visibleImages(): UiLibImageI[] {
        return (this.images ?? []).slice(0, CAOS_SLOTS.length);
    }

    ngAfterViewInit(): void {
        const el = this.section?.nativeElement;
        if (!el || !isPlatformBrowser(this.platformId)) return;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
        if (typeof globalThis.IntersectionObserver !== 'function') return;

        // solo escucha el scroll mientras la sección está en pantalla
        this.observer = new IntersectionObserver(([entry]) => (entry?.isIntersecting ? this.listen() : this.unlisten()));
        this.observer.observe(el);
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
        this.unlisten();
    }

    /** Progreso de -1 (la sección asoma por abajo) a 1 (sale por arriba). */
    updateProgress(): void {
        const el = this.section?.nativeElement;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const progress = (vh / 2 - (rect.top + rect.height / 2)) / ((vh + rect.height) / 2);
        el.style.setProperty('--caos-p', Math.max(-1, Math.min(1, progress)).toFixed(4));
    }

    private schedule(): void {
        if (this.frame !== null) return;
        this.frame = requestAnimationFrame(() => {
            this.frame = null;
            this.updateProgress();
        });
    }

    private listen(): void {
        if (this.listening) return;
        this.listening = true;
        this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, { passive: true }));
        this.schedule();
    }

    private unlisten(): void {
        if (!this.listening) return;
        this.listening = false;
        window.removeEventListener('scroll', this.onScroll);
        if (this.frame !== null) cancelAnimationFrame(this.frame);
        this.frame = null;
    }
}
