import { NgTemplateOutlet, isPlatformBrowser } from '@angular/common';
import {
    AfterViewInit,
    ChangeDetectionStrategy,
    Component,
    ElementRef,
    EventEmitter,
    Inject,
    Input,
    OnChanges,
    OnDestroy,
    Output,
    PLATFORM_ID,
    TemplateRef,
    ViewChild,
    ViewChildren,
    QueryList,
    contentChildren,
    effect,
    signal,
} from '@angular/core';
import { TabsVariant } from './tabs.interface';

/** Una pestaña. Su contenido solo se pinta cuando está activa. */
@Component({
    selector: 'lib-tab',
    template: `<ng-template #content><ng-content></ng-content></ng-template>`,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabComponent {
    @Input({ required: true }) label!: string;
    @Input() disabled = false;
    @ViewChild('content', { static: true }) content!: TemplateRef<unknown>;
}

/**
 * Pestañas accesibles (patrón WAI-ARIA tabs): flechas, Inicio y Fin para moverse,
 * solo la pestaña activa entra en el orden de tabulación y el contenido de cada
 * una va en su `tabpanel`. Un indicador se desliza bajo la pestaña activa.
 */
@Component({
    selector: 'lib-tabs',
    imports: [NgTemplateOutlet],
    templateUrl: './tabs.component.html',
    styleUrl: './tabs.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent implements OnChanges, AfterViewInit, OnDestroy {
    private static nextId = 0;

    @Input() selectedIndex = 0;
    @Input() variant: TabsVariant = 'underline';
    @Input() label?: string;
    @Output() selectedIndexChange = new EventEmitter<number>();

    readonly tabs = contentChildren(TabComponent);
    readonly active = signal(0);
    readonly indicator = signal({ left: 0, width: 0 });
    readonly baseId = `lib-tabs-${TabsComponent.nextId++}`;

    @ViewChildren('tabButton') private buttons?: QueryList<ElementRef<HTMLButtonElement>>;
    private resizeObserver?: ResizeObserver;
    private readonly isBrowser: boolean;

    constructor(@Inject(PLATFORM_ID) platformId: object) {
        this.isBrowser = isPlatformBrowser(platformId);
        // si cambian las pestañas o la activa, recoloca el indicador
        effect(() => {
            this.tabs();
            this.active();
            queueMicrotask(() => this.measure());
        });
    }

    ngOnChanges(): void {
        this.active.set(this.firstEnabled(this.selectedIndex));
    }

    ngAfterViewInit(): void {
        this.active.set(this.firstEnabled(this.active()));
        if (!this.isBrowser || typeof ResizeObserver === 'undefined') return;
        this.resizeObserver = new ResizeObserver(() => this.measure());
        const list = this.buttons?.first?.nativeElement.parentElement;
        if (list) this.resizeObserver.observe(list);
    }

    ngOnDestroy(): void {
        this.resizeObserver?.disconnect();
    }

    select(index: number, focus = false): void {
        const tab = this.tabs()[index];
        if (!tab || tab.disabled) return;
        if (index !== this.active()) {
            this.active.set(index);
            this.selectedIndexChange.emit(index);
        }
        if (focus) this.buttons?.get(index)?.nativeElement.focus();
    }

    onKeydown(event: KeyboardEvent): void {
        const count = this.tabs().length;
        const moves: Record<string, () => number> = {
            ArrowRight: () => this.step(1),
            ArrowLeft: () => this.step(-1),
            Home: () => this.step(1, -1),
            End: () => this.step(-1, count),
        };
        const move = moves[event.key];
        if (!move) return;
        event.preventDefault();
        this.select(move(), true);
    }

    tabId(index: number): string {
        return `${this.baseId}-tab-${index}`;
    }

    panelId(index: number): string {
        return `${this.baseId}-panel-${index}`;
    }

    /** Siguiente pestaña habilitada en una dirección, dando la vuelta. */
    private step(direction: 1 | -1, from = this.active()): number {
        const tabs = this.tabs();
        const count = tabs.length;
        for (let i = 1; i <= count; i++) {
            const index = (((from + direction * i) % count) + count) % count;
            if (!tabs[index].disabled) return index;
        }
        return this.active();
    }

    private firstEnabled(index: number): number {
        const tabs = this.tabs();
        if (!tabs.length) return Math.max(0, index);
        const safe = Math.min(Math.max(0, index), tabs.length - 1);
        return tabs[safe].disabled ? this.step(1, safe) : safe;
    }

    private measure(): void {
        const button = this.buttons?.get(this.active())?.nativeElement;
        if (!button) return;
        this.indicator.set({ left: button.offsetLeft, width: button.offsetWidth });
    }
}
