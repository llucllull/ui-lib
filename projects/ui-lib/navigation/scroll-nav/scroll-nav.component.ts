import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Inject,
    Input,
    NgZone,
    OnChanges,
    OnDestroy,
    Output,
    PLATFORM_ID,
    signal,
} from '@angular/core';
import { ScrollNavItemI } from './scroll-nav.interface';

/**
 * Índice de la página que marca la sección que se está leyendo y cuánto se ha
 * leído. En escritorio es una lista vertical fija; en móvil, una barra horizontal
 * arriba. Al pulsar un apartado hace scroll hasta él y le pasa el foco.
 */
@Component({
    selector: 'lib-scroll-nav',
    templateUrl: './scroll-nav.component.html',
    styleUrl: './scroll-nav.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollNavComponent implements OnChanges, AfterViewInit, OnDestroy {
    @Input({ required: true }) items: ScrollNavItemI[] = [];
    @Input() title?: string;
    @Input() label = 'En esta página';
    /** Altura del header fijo, para que la sección no quede tapada al saltar. */
    @Input() offset = 96;
    @Output() activeChange = new EventEmitter<string>();

    readonly active = signal<string | null>(null);
    readonly progress = signal(0);

    private observer?: IntersectionObserver;
    private frame: number | null = null;
    private readonly visible = new Set<string>();
    private readonly isBrowser: boolean;
    private readonly onScroll = () => this.scheduleProgress();

    constructor(
        @Inject(PLATFORM_ID) platformId: object,
        @Inject(DOCUMENT) private readonly document: Document,
        private readonly zone: NgZone,
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngOnChanges(): void {
        if (!this.active() && this.items?.length) this.active.set(this.items[0].id);
        if (this.observer) this.observe();
    }

    ngAfterViewInit(): void {
        if (!this.isBrowser) return;
        this.observe();
        this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, { passive: true }));
        this.scheduleProgress();
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
        if (this.isBrowser) window.removeEventListener('scroll', this.onScroll);
        if (this.frame !== null) cancelAnimationFrame(this.frame);
    }

    go(event: Event, id: string): void {
        const target = this.document.getElementById(id);
        if (!target) return;
        event.preventDefault();
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const top = target.getBoundingClientRect().top + window.scrollY - this.offset;
        window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
        // el foco va a la sección para que el teclado siga desde allí
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        this.setActive(id);
        history.replaceState?.(null, '', `#${id}`);
    }

    /** Elige la primera sección visible en el orden del índice. */
    pickActive(): void {
        const first = this.items.find((item) => this.visible.has(item.id));
        if (first) this.setActive(first.id);
    }

    updateProgress(): void {
        const sections = this.items.map((item) => this.document.getElementById(item.id)).filter((el): el is HTMLElement => !!el);
        if (!sections.length) return;
        const start = sections[0].getBoundingClientRect().top + window.scrollY - this.offset;
        const last = sections[sections.length - 1];
        const end = last.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
        const ratio = end > start ? (window.scrollY - start) / (end - start) : 1;
        this.progress.set(Math.round(Math.min(1, Math.max(0, ratio)) * 100));
    }

    private setActive(id: string): void {
        if (this.active() === id) return;
        this.active.set(id);
        this.zone.run(() => this.activeChange.emit(id));
    }

    private observe(): void {
        if (typeof globalThis.IntersectionObserver !== 'function') return;
        this.observer?.disconnect();
        this.visible.clear();
        this.observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) this.visible.add(entry.target.id);
                    else this.visible.delete(entry.target.id);
                }
                this.pickActive();
            },
            // la sección activa es la que ocupa la franja superior de la pantalla
            { rootMargin: `-${this.offset}px 0px -55% 0px` },
        );
        for (const item of this.items) {
            const el = this.document.getElementById(item.id);
            if (el) this.observer.observe(el);
        }
    }

    private scheduleProgress(): void {
        if (this.frame !== null) return;
        this.frame = requestAnimationFrame(() => {
            this.frame = null;
            this.updateProgress();
        });
    }
}
