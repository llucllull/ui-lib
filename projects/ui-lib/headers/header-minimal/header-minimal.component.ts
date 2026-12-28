import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HeaderScrollDirective, LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI, UiLibImageI, UiLibNavItemsI, UiLibSocialItemsI } from '@lluc_llull/ui-lib/interfaces';
import { NavModalComponent } from '@lluc_llull/ui-lib/modals';

/**
 * Header mínimo: marca a la izquierda y enlaces a la derecha, sin botones.
 * Al hacer scroll solo aparece una línea inferior. En móvil, botón "Menú" y NavModal.
 */
@Component({
    selector: 'lib-header-minimal',
    imports: [LinkTypeDirective, HeaderScrollDirective, NavModalComponent],
    templateUrl: './header-minimal.component.html',
    styleUrl: './header-minimal.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        style: 'display: contents',
    },
})
export class HeaderMinimalComponent {
    @Input() logo?: UiLibImageI;
    @Input() logoDark?: UiLibImageI;
    @Input() logoText?: string;
    @Input() homeLink?: UiLibButtonI;
    @Input() navItems?: UiLibNavItemsI[];
    @Input() socialItems?: UiLibSocialItemsI[];
    /** Texto del botón de menú en móvil. */
    @Input() menuLabel = 'Menú';

    isMenuOpen = false;
    isMenuClosing = false;

    get modalItems(): UiLibNavItemsI[] {
        return (this.navItems ?? []).map((item) => ({ ...item, name: item.name ?? item.label }));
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
