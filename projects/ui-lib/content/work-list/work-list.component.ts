import { isPlatformBrowser } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    Inject,
    Input,
    OnDestroy,
    PLATFORM_ID,
    ViewChild,
} from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiIconComponent, UiImageComponent } from '@lluc_llull/ui-lib/shared';
import { WorkListItemI } from './work-list.interface';

/**
 * Lista de trabajos con títulos grandes, numerados en orden. Con ratón, la imagen
 * de cada trabajo sigue al cursor al pasar por encima; en táctil o con movimiento
 * reducido no aparece.
 */
@Component({
    selector: 'lib-work-list',
    imports: [LinkTypeDirective, UiIconComponent, UiImageComponent],
    templateUrl: './work-list.component.html',
    styleUrl: './work-list.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class WorkListComponent implements OnDestroy {
    @Input() title?: string;
    @Input() intro?: string;
    @Input() items?: WorkListItemI[];

    @ViewChild('preview') private preview?: ElementRef<HTMLElement>;

    activeIndex: number | null = null;
    private frame: number | null = null;
    private pointer = { x: 0, y: 0 };
    private readonly canPreview: boolean;

    constructor(
        private readonly cdr: ChangeDetectorRef,
        @Inject(PLATFORM_ID) platformId: object,
    ) {
        this.canPreview =
            isPlatformBrowser(platformId) &&
            !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches &&
            !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    }

    get activeImage() {
        return this.activeIndex === null ? undefined : this.items?.[this.activeIndex]?.image;
    }

    pad(index: number): string {
        return String(index + 1).padStart(2, '0');
    }

    onEnter(index: number): void {
        if (!this.canPreview || !this.items?.[index]?.image) return;
        this.activeIndex = index;
        this.cdr.markForCheck();
    }

    onLeave(): void {
        if (this.activeIndex === null) return;
        this.activeIndex = null;
        this.cdr.markForCheck();
    }

    onMove(event: PointerEvent): void {
        if (!this.canPreview) return;
        this.pointer = { x: event.clientX, y: event.clientY };
        if (this.frame !== null) return;
        this.frame = requestAnimationFrame(() => {
            this.frame = null;
            const el = this.preview?.nativeElement;
            if (el) el.style.transform = `translate3d(${this.pointer.x}px, ${this.pointer.y}px, 0) translate(-50%, -50%)`;
        });
    }

    ngOnDestroy(): void {
        if (this.frame !== null) cancelAnimationFrame(this.frame);
    }
}
