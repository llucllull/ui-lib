import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { HeaderCenteredComponent } from './header-centered.component';

describe('HeaderCenteredComponent', () => {
    let fixture: ComponentFixture<HeaderCenteredComponent>;
    let component: HeaderCenteredComponent;
    const el = () => fixture.nativeElement as HTMLElement;
    const link = (label: string, url: string) => ({ label, url, linkType: LinkType.Internal });

    const navItems = [
        { label: 'Explora', children: [link('Hoteles', '/hotels'), link('Villas', '/villas')] },
        link('Soporte', '/support'),
        link('Noticias', '/news'),
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [HeaderCenteredComponent] }).compileComponents();
        fixture = TestBed.createComponent(HeaderCenteredComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('navItems', navItems);
        fixture.componentRef.setInput('logoText', 'Canary');
        fixture.componentRef.setInput('secondaryAction', link('Iniciar sesión', '/login'));
        fixture.componentRef.setInput('cta', link('Tienda', '/shop'));
        fixture.detectChanges();
    });

    it('renders brand, links, secondary action and CTA', () => {
        expect(el().querySelector('.header-centered__brand')?.getAttribute('aria-label')).toBe('Canary');
        expect(el().querySelectorAll('.header-centered__pill > li').length).toBe(3);
        expect(el().querySelector('.header-centered__secondary')?.getAttribute('href')).toBe('/login');
        expect(el().querySelector('.header-centered__cta')?.textContent).toContain('Tienda');
    });

    it('opens and closes a dropdown with the button, Escape and outside clicks', () => {
        const trigger = el().querySelector('button.header-centered__link') as HTMLButtonElement;
        const dropdown = el().querySelector('.header-centered__dropdown') as HTMLElement;
        expect(trigger.getAttribute('aria-expanded')).toBe('false');

        trigger.click();
        fixture.detectChanges();
        expect(trigger.getAttribute('aria-expanded')).toBe('true');
        expect(dropdown.classList).toContain('is-open');
        expect(trigger.getAttribute('aria-controls')).toBe(dropdown.id);

        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        fixture.detectChanges();
        expect(trigger.getAttribute('aria-expanded')).toBe('false');

        trigger.click();
        fixture.detectChanges();
        document.body.click();
        fixture.detectChanges();
        expect(component.openDropdown).toBeNull();
    });

    it('flattens dropdown children into the mobile menu items', () => {
        expect(component.modalItems.map((item) => item.label)).toEqual(['Hoteles', 'Villas', 'Soporte', 'Noticias']);
        expect(component.modalItems.every((item) => !!item.name)).toBe(true);
    });

    it('opens the nav modal from the menu button', () => {
        const menu = el().querySelector('.header-centered__menu') as HTMLButtonElement;
        menu.click();
        fixture.detectChanges();
        expect(menu.getAttribute('aria-expanded')).toBe('true');
        expect(el().querySelector('lib-nav-modal')).toBeTruthy();

        component.closeMenu();
        fixture.detectChanges();
        expect(component.isMenuClosing).toBe(true);
    });
});
