import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    ElementRef,
    HostListener,
    Input,
} from '@angular/core';
import { HeaderScrollDirective, LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI, UiLibImageI, UiLibNavItemsI, UiLibSocialItemsI } from '@lluc_llull/ui-lib/interfaces';
import { NavModalComponent } from '@lluc_llull/ui-lib/modals';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';

/**
 * Header con la navegación centrada en una cápsula, un enlace secundario y una
 * llamada a la acción a la derecha. Los enlaces con `children` abren un desplegable.
 * Por debajo de 1024px la navegación pasa al NavModal.
 */
@Component({
    selector: 'lib-header-centered',
    imports: [LinkTypeDirective, UiIconComponent, HeaderScrollDirective, NavModalComponent],
    templateUrl: './header-centered.component.html',
    styleUrl: './header-centered.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        style: 'display: contents',
    },
})
export class HeaderCenteredComponent {
    @Input() logo?: UiLibImageI;
    @Input() logoDark?: UiLibImageI;
    /** Texto de marca. Se muestra junto al logo o en su lugar. */
    @Input() logoText?: string;
    @Input() homeLink?: UiLibButtonI;
    @Input() navItems?: UiLibNavItemsI[];
    /** Enlace discreto antes del CTA, p. ej. "Iniciar sesión". */
    @Input() secondaryAction?: UiLibButtonI;
    @Input() cta?: UiLibButtonI;
    @Input() socialItems?: UiLibSocialItemsI[];

    openDropdown: number | null = null;
    isMenuOpen = false;
    isMenuClosing = false;

    constructor(
        private readonly host: ElementRef<HTMLElement>,
        private readonly cdr: ChangeDetectorRef,
    ) {}

    /** Enlaces para el NavModal: los hijos de un desplegable pasan a ser enlaces sueltos. */
    get modalItems(): UiLibNavItemsI[] {
        // reduce en vez de flatMap: el build de publicación compila con una lib anterior a ES2019
        return (this.navItems ?? []).reduce<UiLibNavItemsI[]>((items, item) => {
            const children = (item.children ?? []).map((child: UiLibNavItemsI) => ({ ...child, name: child.label }));
            return item.url ? [...items, { ...item, name: item.name ?? item.label }, ...children] : [...items, ...children];
        }, []);
    }

    toggleDropdown(index: number): void {
        this.openDropdown = this.openDropdown === index ? null : index;
    }

    @HostListener('document:keydown.escape')
    closeDropdown(): void {
        if (this.openDropdown === null) return;
        this.openDropdown = null;
        this.cdr.markForCheck();
    }

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        if (this.openDropdown === null) return;
        const target = event.target as Node | null;
        const nav = this.host.nativeElement.parentElement?.querySelector('.header-centered__nav');
        if (target && nav?.contains(target)) return;
        this.closeDropdown();
    }

    toggleMenu(): void {
        if (this.isMenuOpen) {
            this.closeMenu();
            return;
        }
        this.isMenuClosing = false;
        this.isMenuOpen = true;
    }

    closeMenu(): void {
        if (!this.isMenuOpen && !this.isMenuClosing) return;
        this.isMenuClosing = true;
        this.isMenuOpen = false;
    }

    finishMenuClose(event: TransitionEvent): void {
        if (!this.isMenuClosing || event.propertyName !== 'visibility') return;
        if (!(event.target instanceof HTMLElement) || !event.target.classList.contains('modal-content')) return;
        this.isMenuClosing = false;
    }
}
