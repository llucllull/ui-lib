import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, Inject, Input, OnChanges, OnDestroy, PLATFORM_ID } from '@angular/core';

export interface CountUpParts {
    prefix: string;
    value: number;
    decimals: number;
    suffix: string;
}

/**
 * Separa un texto como "+5.000 visitas" o "98,5%" en prefijo, número y sufijo.
 * Devuelve null si no hay ningún número que animar.
 */
export function parseCountUp(text: string): CountUpParts | null {
    const match = /^(\D*?)(\d[\d.,]*)(.*)$/s.exec(text ?? '');
    if (!match) return null;
    const [, prefix, raw, suffix] = match;
    // "5.000" y "5,000" son miles; "98,5" y "98.5" son decimales
    const thousands = /^\d{1,3}([.,]\d{3})+$/.test(raw);
    const normalized = thousands ? raw.replace(/[.,]/g, '') : raw.replace(',', '.');
    const value = Number(normalized);
    if (!Number.isFinite(value)) return null;
    const decimals = thousands ? 0 : (normalized.split('.')[1]?.length ?? 0);
    return { prefix, value, decimals, suffix };
}

/**
 * Cuenta desde 0 hasta el número del texto la primera vez que el elemento entra
 * en pantalla. Sin JS, en SSR o con movimiento reducido muestra el texto final.
 * El texto final queda siempre en `aria-label`, así que el lector de pantalla no
 * lee los pasos intermedios.
 */
@Directive({
    selector: '[countUp]',
    standalone: true,
})
export class CountUpDirective implements OnChanges, OnDestroy {
    @Input({ required: true }) countUp = '';
    /** Duración en milisegundos. */
    @Input() countUpDuration = 1400;

    private observer?: IntersectionObserver;
    private frame: number | null = null;
    private readonly isBrowser: boolean;

    constructor(
        private readonly el: ElementRef<HTMLElement>,
        @Inject(PLATFORM_ID) platformId: object,
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnChanges(): void {
        this.stop();
        const host = this.el.nativeElement;
        const text = this.countUp ?? '';
        host.textContent = text;
        host.setAttribute('aria-label', text);

        const parts = parseCountUp(text);
        const reduced =
            this.isBrowser && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!parts || !this.isBrowser || reduced || typeof globalThis.IntersectionObserver !== 'function') return;

        host.textContent = this.format(parts, 0);
        this.observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((e) => e.isIntersecting)) return;
                this.observer?.disconnect();
                this.animate(parts);
            },
            { threshold: 0.4 },
        );
        this.observer.observe(host);
    }

    ngOnDestroy(): void {
        this.stop();
    }

    private animate(parts: CountUpParts): void {
        const start = performance.now();
        const step = (now: number) => {
            const t = Math.min(1, (now - start) / this.countUpDuration);
            const eased = 1 - Math.pow(1 - t, 4);
            this.el.nativeElement.textContent = t < 1 ? this.format(parts, parts.value * eased) : this.countUp;
            this.frame = t < 1 ? requestAnimationFrame(step) : null;
        };
        this.frame = requestAnimationFrame(step);
    }

    private format(parts: CountUpParts, current: number): string {
        return `${parts.prefix}${current.toFixed(parts.decimals)}${parts.suffix}`;
    }

    private stop(): void {
        this.observer?.disconnect();
        this.observer = undefined;
        if (this.frame !== null) cancelAnimationFrame(this.frame);
        this.frame = null;
    }
}
