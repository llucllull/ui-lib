import { isPlatformBrowser } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    Inject,
    Input,
    OnDestroy,
    PLATFORM_ID,
    QueryList,
    ViewChildren,
    signal,
} from '@angular/core';
import { UiImageComponent } from '@lluc_llull/ui-lib/shared';
import { ImageScrollItemI } from './image-scroll.interface';

/**
 * Lista de puntos a la izquierda e imagen fija a la derecha: al hacer scroll, el
 * punto que pasa por el centro de la pantalla se activa y la imagen cambia a la
 * suya. En móvil cada punto muestra su imagen debajo.
 */
@Component({
    selector: 'lib-image-scroll',
    imports: [UiImageComponent],
    templateUrl: './image-scroll.component.html',
    styleUrl: './image-scroll.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { style: 'display: contents' },
})
export class ImageScrollComponent implements AfterViewInit, OnDestroy {
    @Input() title?: string;
    @Input() intro?: string;
    @Input() items?: ImageScrollItemI[];

    @ViewChildren('step') private steps?: QueryList<ElementRef<HTMLElement>>;

    readonly active = signal(0);
    private observer?: IntersectionObserver;

    constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {}

    ngAfterViewInit(): void {
        if (!isPlatformBrowser(this.platformId) || typeof globalThis.IntersectionObserver !== 'function') return;
        this.observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    const index = Number((entry.target as HTMLElement).dataset['index']);
                    if (!Number.isNaN(index)) this.active.set(index);
                }
            },
            // una franja fina en el centro de la pantalla decide qué punto está activo
            { rootMargin: '-45% 0px -45% 0px' },
        );
        this.steps?.forEach((step) => this.observer!.observe(step.nativeElement));
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
    }
}
