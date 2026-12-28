import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    HostListener,
    Input,
    OnChanges,
    Output,
    SimpleChanges,
} from '@angular/core';
import { FocusTrapDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';
import { UiIconComponent, UiImageComponent } from '@lluc_llull/ui-lib/shared';
import { GalleryModalLabelsI } from './gallery-modal.interface';

const DEFAULT_LABELS: GalleryModalLabelsI = {
    close: 'Cerrar galería',
    previous: 'Imagen anterior',
    next: 'Imagen siguiente',
    gallery: 'Galería de imágenes',
};

/**
 * Visor de imágenes a pantalla completa con contador, miniaturas, flechas,
 * teclado (← →) y gesto de deslizar en móvil. Siempre oscuro, para las fotos.
 */
@Component({
    selector: 'lib-gallery-modal',
    imports: [UiIconComponent, UiImageComponent, FocusTrapDirective],
    templateUrl: './gallery-modal.component.html',
    styleUrl: './gallery-modal.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[class.is-closing]': 'closing',
    },
})
export class GalleryModalComponent implements OnChanges {
    @Input() images: UiLibImageI[] = [];
    @Input() startIndex = 0;
    @Input() closing = false;
    @Input() labels: Partial<GalleryModalLabelsI> = {};

    @Output() close = new EventEmitter<void>();
    @Output() closed = new EventEmitter<void>();
    @Output() indexChange = new EventEmitter<number>();

    index = 0;
    private pointerStartX: number | null = null;

    get text(): GalleryModalLabelsI {
        return { ...DEFAULT_LABELS, ...this.labels };
    }

    get current(): UiLibImageI | undefined {
        return this.images[this.index];
    }

    get caption(): string {
        return this.current?.texts?.title || this.current?.alt || '';
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['startIndex'] || changes['images']) {
            this.index = this.clamp(this.startIndex);
        }
    }

    pad(value: number): string {
        return String(value).padStart(2, '0');
    }

    go(index: number): void {
        if (!this.images.length) return;
        const total = this.images.length;
        const next = ((index % total) + total) % total;
        if (next === this.index) return;
        this.index = next;
        this.indexChange.emit(next);
    }

    previous(): void {
        this.go(this.index - 1);
    }

    next(): void {
        this.go(this.index + 1);
    }

    @HostListener('keydown', ['$event'])
    onKeydown(event: KeyboardEvent): void {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            this.previous();
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            this.next();
        }
    }

    onPointerDown(event: PointerEvent): void {
        this.pointerStartX = event.clientX;
    }

    onPointerUp(event: PointerEvent): void {
        if (this.pointerStartX === null) return;
        const delta = event.clientX - this.pointerStartX;
        this.pointerStartX = null;
        if (Math.abs(delta) < 50) return;
        if (delta < 0) {
            this.next();
        } else {
            this.previous();
        }
    }

    onTransitionEnd(event: TransitionEvent): void {
        if (this.closing && event.target === event.currentTarget && event.propertyName === 'opacity') {
            this.closed.emit();
        }
    }

    private clamp(index: number): number {
        if (!this.images.length) return 0;
        return Math.min(Math.max(0, Math.trunc(index) || 0), this.images.length - 1);
    }
}
