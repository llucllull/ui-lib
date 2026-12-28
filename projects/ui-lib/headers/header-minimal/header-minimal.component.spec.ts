import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { HeaderMinimalComponent } from './header-minimal.component';

describe('HeaderMinimalComponent', () => {
    let fixture: ComponentFixture<HeaderMinimalComponent>;
    const el = () => fixture.nativeElement as HTMLElement;
    const navItems = ['About', 'Works', 'Services'].map((label) => ({
        label,
        url: `/${label.toLowerCase()}`,
        linkType: LinkType.Internal,
    }));

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [HeaderMinimalComponent] }).compileComponents();
        fixture = TestBed.createComponent(HeaderMinimalComponent);
    });

    it('renders the wordmark and the links', () => {
        fixture.componentRef.setInput('logoText', 'Habito');
        fixture.componentRef.setInput('navItems', navItems);
        fixture.detectChanges();
        expect(el().querySelector('.header-minimal__wordmark')?.textContent).toBe('Habito');
        expect([...el().querySelectorAll('.header-minimal__nav a')].map((a) => a.getAttribute('href'))).toEqual([
            '/about',
            '/works',
            '/services',
        ]);
    });

    it('uses the menu label and toggles the nav modal', () => {
        fixture.componentRef.setInput('navItems', navItems);
        fixture.componentRef.setInput('menuLabel', 'Menu');
        fixture.detectChanges();
        const button = el().querySelector('.header-minimal__menu') as HTMLButtonElement;
        expect(button.textContent?.trim()).toBe('Menu');
        button.click();
        fixture.detectChanges();
        expect(button.getAttribute('aria-expanded')).toBe('true');
        expect(el().querySelector('lib-nav-modal')).toBeTruthy();
    });

    it('does not render navigation or menu without links', () => {
        fixture.detectChanges();
        expect(el().querySelector('nav')).toBeNull();
        expect(el().querySelector('.header-minimal__menu')).toBeNull();
    });

    it('renders separate light and dark logos', () => {
        fixture.componentRef.setInput('logo', { url: '/light.svg', alt: 'Brand' });
        fixture.componentRef.setInput('logoDark', { url: '/dark.svg', alt: 'Brand' });
        fixture.detectChanges();
        expect(el().querySelector('.is-light')?.getAttribute('src')).toBe('/light.svg');
        expect(el().querySelector('.is-dark')?.getAttribute('src')).toBe('/dark.svg');
        expect(el().querySelector('.header-minimal__brand')?.getAttribute('aria-label')).toBe('Brand');
    });
});
