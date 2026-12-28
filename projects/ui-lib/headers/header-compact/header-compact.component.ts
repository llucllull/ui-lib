import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { LinkTypeDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibButtonI, UiLibImageI, UiLibNavItemsI, UiLibSocialItemsI } from '@lluc_llull/ui-lib/interfaces';
import { NavModalComponent } from '@lluc_llull/ui-lib/modals';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';

/**
 * Barra flotante y compacta dividida en segmentos: menú, marca con badge y enlaces,
 * una acción secundaria y el CTA destacado. Pensada para webs de eventos o campañas.
 * El botón de menú abre el NavModal con todos los enlaces en cualquier tamaño.
 */
@Component({
    selector: 'lib-header-compact',
    imports: [LinkTypeDirective, UiIconComponent, NavModalComponent],
    templateUrl: './header-compact.component.html',
    styleUrl: './header-compact.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        style: 'display: contents',
    },
})
export class HeaderCompactComponent {
    /** Logo claro: la barra siempre es oscura. */
    @Input() logo?: UiLibImageI;
    @Input() logoText?: string;
    /** Etiqueta corta junto a la marca, p. ej. la edición o la ciudad. */
    @Input() badge?: string;
    @Input() homeLink?: UiLibButtonI;
    @Input() navItems?: UiLibNavItemsI[];
    @Input() secondaryAction?: UiLibButtonI;
    @Input() cta?: UiLibButtonI;
    @Input() socialItems?: UiLibSocialItemsI[];

    isMenuOpen = false;
    isMenuClosing = false;

    get modalItems(): UiLibNavItemsI[] {
        const items = (this.navItems ?? []).map((item) => ({ ...item, name: item.name ?? item.label }));
        if (this.secondaryAction) {
            items.push({ ...this.secondaryAction, name: this.secondaryAction.label });
        }
        return items;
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
