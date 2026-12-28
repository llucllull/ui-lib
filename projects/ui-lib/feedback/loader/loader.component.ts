import { isPlatformBrowser } from '@angular/common';
import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Inject,
    Input,
    NgZone,
    OnChanges,
    OnDestroy,
    OnInit,
    Output,
    PLATFORM_ID,
    SimpleChanges,
    computed,
    signal,
} from '@angular/core';
import { LoaderSize, LoaderVariant } from './loader.interface';

/** Duración de la cortina de salida del contador, en ms. */
export const LOADER_EXIT_MS = 900;

/**
 * Indicadores de carga en cuatro estilos:
 * - `squares`, `dots` y `bar`: indeterminados, para dentro de la página.
 * - `counter`: porcentaje enorme con una línea, pensado para la carga inicial a
 *   pantalla completa. Sin `progress` avanza solo hasta ~90 % y, cuando `loading`
 *   pasa a false, llega a 100, sube como una cortina y emite `done`.
 */
@Component({
    selector: 'lib-loader',
    templateUrl: './loader.component.html',
    styleUrl: './loader.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoaderComponent implements OnInit, OnChanges, OnDestroy {
    @Input() variant: LoaderVariant = 'squares';
    @Input() label = 'Cargando';
    @Input() size: LoaderSize = 'md';
    /** Solo `counter`: progreso real de 0 a 100. Si no llega, se simula. */
    @Input() progress: number | null = null;
    /** Solo `counter`: cuando pasa a false, el contador termina y sale. */
    @Input() loading = true;
    /** Solo `counter`: ocupa toda la pantalla por encima de todo. */
    @Input() fullscreen = false;
    @Output() done = new EventEmitter<void>();

    readonly shown = signal(0);
    readonly rounded = computed(() => Math.round(this.shown()));
    readonly exiting = signal(false);
    readonly finished = signal(false);

    readonly cells = Array.from({ length: 9 }, (_, i) => (i % 3) + Math.floor(i / 3));

    private frame: number | null = null;
    private exitTimer: ReturnType<typeof setTimeout> | null = null;
    private readonly isBrowser: boolean;
    private readonly reducedMotion: boolean;

    constructor(
        @Inject(PLATFORM_ID) platformId: object,
        private readonly zone: NgZone,
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
        this.reducedMotion = this.isBrowser && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    }

    ngOnInit(): void {
        if (this.variant === 'counter' && this.isBrowser) this.tick();
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (this.variant !== 'counter' || !this.isBrowser) return;
        if (changes['loading']?.currentValue === true && this.finished()) this.reset();
        this.tick();
    }

    ngOnDestroy(): void {
        if (this.frame !== null) cancelAnimationFrame(this.frame);
        if (this.exitTimer) clearTimeout(this.exitTimer);
    }

    /** Valor al que tiende el contador ahora mismo. */
    target(): number {
        if (!this.loading) return 100;
        if (this.progress !== null && this.progress !== undefined) return Math.min(100, Math.max(0, this.progress));
        return 92;
    }

    private tick(): void {
        if (this.frame !== null || this.exiting()) return;
        this.zone.runOutsideAngular(() => {
            const step = () => {
                this.frame = null;
                const target = this.target();
                const current = this.shown();
                // sin progreso real, el avance se frena al acercarse a 92
                const ease = this.progress === null && this.loading ? 0.015 : 0.12;
                const next = this.reducedMotion ? target : current + (target - current) * ease;
                this.shown.set(Math.abs(target - next) < 0.4 ? target : next);

                if (this.shown() >= 100) return this.finish();
                if (this.shown() !== target || (this.loading && this.progress === null)) {
                    this.frame = requestAnimationFrame(step);
                }
            };
            this.frame = requestAnimationFrame(step);
        });
    }

    private finish(): void {
        this.exiting.set(true);
        this.exitTimer = setTimeout(
            () => {
                this.finished.set(true);
                this.zone.run(() => this.done.emit());
            },
            this.reducedMotion ? 0 : LOADER_EXIT_MS,
        );
    }

    private reset(): void {
        this.shown.set(0);
        this.exiting.set(false);
        this.finished.set(false);
    }
}
