import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, OnDestroy, Output, SimpleChanges, signal } from '@angular/core';
import { FocusTrapDirective } from '@lluc_llull/ui-lib/directives';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { DrawerPosition } from './drawer.interface';

/** Duración de la animación de cierre, en ms. */
export const DRAWER_EXIT_MS = 280;

/**
 * Panel lateral (o inferior) por encima de la página. Lleva el foco dentro,
 * bloquea el scroll y se cierra con Escape, con la X o pulsando fuera; en los tres
 * casos emite `closed` y el padre pone `open` a false. El contenido va proyectado;
 * lo que lleve `drawerFooter` queda fijo abajo.
 */
@Component({
    selector: 'lib-drawer',
    imports: [FocusTrapDirective, UiIconComponent],
    template: `
        @if (rendered()) {
            <div class="drawer" [attr.data-position]="position" [class.is-closing]="closing()">
                <div class="drawer__backdrop" (click)="requestClose()"></div>
                <section
                    class="drawer__panel"
                    role="dialog"
                    aria-modal="true"
                    [attr.aria-labelledby]="titleId"
                    [style.--drawer-size]="size"
                    focusTrap
                    (focusTrapEscape)="requestClose()"
                    (animationend)="onAnimationEnd($event)"
                >
                    <header class="drawer__head">
                        <h2 class="drawer__title" [id]="titleId">{{ title }}</h2>
                        <button type="button" class="drawer__close" [attr.aria-label]="closeLabel" (click)="requestClose()">
                            <ui-icon name="x" [size]="20" color="currentColor"></ui-icon>
                        </button>
                    </header>
                    <div class="drawer__body">
                        <ng-content></ng-content>
                    </div>
                    <footer class="drawer__footer">
                        <ng-content select="[drawerFooter]"></ng-content>
                    </footer>
                </section>
            </div>
        }
    `,
    styleUrl: './drawer.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DrawerComponent implements OnChanges, OnDestroy {
    private static nextId = 0;

    @Input() open = false;
    @Input({ required: true }) title!: string;
    @Input() position: DrawerPosition = 'right';
    /** Ancho (o alto en `bottom`). Cualquier valor CSS. */
    @Input() size = 'min(26rem, 100vw)';
    @Input() closeLabel = 'Cerrar panel';
    @Output() closed = new EventEmitter<void>();

    readonly rendered = signal(false);
    readonly closing = signal(false);
    readonly titleId = `lib-drawer-title-${DrawerComponent.nextId++}`;
    private exitTimer: ReturnType<typeof setTimeout> | null = null;

    ngOnChanges(changes: SimpleChanges): void {
        if (!changes['open']) return;
        if (this.open) {
            this.clearExit();
            this.closing.set(false);
            this.rendered.set(true);
        } else if (this.rendered()) {
            this.closing.set(true);
            // por si no llega animationend (movimiento reducido, pestaña oculta)
            this.exitTimer = setTimeout(() => this.finishClose(), DRAWER_EXIT_MS + 50);
        }
    }

    ngOnDestroy(): void {
        this.clearExit();
    }

    requestClose(): void {
        if (!this.closing()) this.closed.emit();
    }

    onAnimationEnd(event: AnimationEvent): void {
        if (this.closing() && event.target === event.currentTarget) this.finishClose();
    }

    private finishClose(): void {
        this.clearExit();
        this.closing.set(false);
        this.rendered.set(false);
    }

    private clearExit(): void {
        if (this.exitTimer) clearTimeout(this.exitTimer);
        this.exitTimer = null;
    }
}
