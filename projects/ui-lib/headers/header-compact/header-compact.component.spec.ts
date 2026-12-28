import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { HeaderCompactComponent } from './header-compact.component';

describe('HeaderCompactComponent', () => {
    let fixture: ComponentFixture<HeaderCompactComponent>;
    let component: HeaderCompactComponent;
    const el = () => fixture.nativeElement as HTMLElement;
    const link = (label: string, icon?: string) => ({
        label,
        url: `/${label.toLowerCase()}`,
        linkType: LinkType.Internal,
        icon,
    });

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [HeaderCompactComponent] }).compileComponents();
        fixture = TestBed.createComponent(HeaderCompactComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('logoText', 'Adnight');
        fixture.componentRef.setInput('badge', 'AMS');
        fixture.componentRef.setInput('navItems', [link('About'), link('FAQ')]);
        fixture.componentRef.setInput('secondaryAction', link('Programa', 'info'));
        fixture.componentRef.setInput('cta', link('Entradas', 'ticket'));
        fixture.detectChanges();
    });

    it('renders every segment', () => {
        expect(el().querySelector('.header-compact__badge')?.textContent).toBe('AMS');
        expect(el().querySelectorAll('.header-compact__nav a').length).toBe(2);
        expect(el().querySelector('.header-compact__secondary')?.textContent).toContain('Programa');
        expect(el().querySelector('.header-compact__cta ui-icon')).toBeTruthy();
    });

    it('includes the secondary action in the menu items', () => {
        expect(component.modalItems.map((item) => item.label)).toEqual(['About', 'FAQ', 'Programa']);
    });

    it('opens the nav modal from the menu segment', () => {
        const menu = el().querySelector('.header-compact__menu') as HTMLButtonElement;
        expect(menu.getAttribute('aria-label')).toBe('Open nav');
        menu.click();
        fixture.detectChanges();
        expect(el().querySelector('lib-nav-modal')).toBeTruthy();
    });

    it('hides the menu button when there is nothing to show', () => {
        fixture.componentRef.setInput('navItems', []);
        fixture.componentRef.setInput('secondaryAction', undefined);
        fixture.detectChanges();
        expect(el().querySelector('.header-compact__menu')).toBeNull();
    });
});
