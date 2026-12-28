import { isPlatformBrowser } from '@angular/common';
import {
    AfterViewInit,
    Directive,
    ElementRef,
    EventEmitter,
    HostListener,
    Inject,
    Input,
    OnDestroy,
    Output,
    PLATFORM_ID,
} from '@angular/core';

const FOCUSABLE = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    'iframe',
    'video[controls]',
    '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Para diálogos y paneles: lleva el foco dentro al abrir, lo mantiene dentro con Tab,
 * emite `focusTrapEscape` con Escape, bloquea el scroll del body y al cerrar
 * devuelve el foco al elemento que abrió el diálogo.
 */
@Directive({
    selector: '[focusTrap]',
    standalone: true,
})
export class FocusTrapDirective implements AfterViewInit, OnDestroy {
    /** Bloquea el scroll de la página mientras el diálogo está abierto. */
    @Input() focusTrapLockScroll = true;
    @Output() focusTrapEscape = new EventEmitter<void>();

    private previousFocus: HTMLElement | null = null;
    private previousOverflow = '';
    private readonly isBrowser: boolean;

    constructor(
        private readonly el: ElementRef<HTMLElement>,
        @Inject(PLATFORM_ID) platformId: object,
    ) {
        this.isBrowser = isPlatformBrowser(platformId);
    }

    ngAfterViewInit(): void {
        if (!this.isBrowser) return;

        this.previousFocus = document.activeElement as HTMLElement | null;
        if (this.focusTrapLockScroll) {
            this.previousOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
        }

        const host = this.el.nativeElement;
        const target = host.querySelector<HTMLElement>('[autofocus]') ?? this.focusables()[0] ?? host;
        if (target === host && !host.hasAttribute('tabindex')) host.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
    }

    ngOnDestroy(): void {
        if (!this.isBrowser) return;
        if (this.focusTrapLockScroll) document.body.style.overflow = this.previousOverflow;
        this.previousFocus?.focus?.({ preventScroll: true });
    }

    @HostListener('keydown', ['$event'])
    onKeydown(event: KeyboardEvent): void {
        if (event.key === 'Escape') {
            event.stopPropagation();
            this.focusTrapEscape.emit();
            return;
        }
        if (event.key !== 'Tab') return;

        const items = this.focusables();
        if (!items.length) {
            event.preventDefault();
            return;
        }

        const first = items[0];
        const last = items[items.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || active === this.el.nativeElement)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && active === last) {
            event.preventDefault();
            first.focus();
        }
    }

    private focusables(): HTMLElement[] {
        return Array.from(this.el.nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
            (item) => !item.closest('[inert]') && item.getAttribute('aria-hidden') !== 'true',
        );
    }
}
