import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { CtaFooterComponent } from './cta-footer.component';

describe('CtaFooterComponent', () => {
    let fixture: ComponentFixture<CtaFooterComponent>;
    let component: CtaFooterComponent;
    const el = () => fixture.nativeElement as HTMLElement;

    const actions = [
        { label: 'Escríbeme', url: 'mailto:hola@example.com', linkType: LinkType.External, icon: 'mail' },
        { label: '+34 600 000 000', url: 'tel:+34600000000', linkType: LinkType.External },
    ];
    const columns = [
        { title: 'Proyectos', items: [{ label: 'Arima', url: '/es/projects/arima', linkType: LinkType.Internal }] },
        { title: 'Legal', items: [{ label: 'Privacidad', url: '/es/privacy', linkType: LinkType.Internal }] },
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [CtaFooterComponent] }).compileComponents();
        fixture = TestBed.createComponent(CtaFooterComponent);
        component = fixture.componentInstance;
    });

    it('renders the title and keeps line breaks', () => {
        fixture.componentRef.setInput('title', 'Hablemos.\nTe respondo en un día.');
        fixture.detectChanges();
        const title = el().querySelector('.cta-footer__title') as HTMLElement;
        expect(title.textContent).toContain('Te respondo en un día.');
        expect(getComputedStyle(title).whiteSpace).toBe('pre-line');
    });

    it('renders the first action as the button and the rest as links', () => {
        fixture.componentRef.setInput('actions', actions);
        fixture.detectChanges();
        const button = el().querySelector('.cta-footer__button') as HTMLAnchorElement;
        expect(button.textContent).toContain('Escríbeme');
        expect(button.getAttribute('href')).toBe('mailto:hola@example.com');
        expect(button.querySelector('ui-icon')).toBeTruthy();
        const links = el().querySelectorAll('.cta-footer__link');
        expect(links.length).toBe(1);
        expect(links[0].getAttribute('href')).toBe('tel:+34600000000');
    });

    it('renders every column with its title and links', () => {
        fixture.componentRef.setInput('columns', columns);
        fixture.detectChanges();
        const titles = [...el().querySelectorAll('.cta-footer__column-title')].map((t) => t.textContent?.trim());
        expect(titles).toEqual(['Proyectos', 'Legal']);
        expect(el().querySelectorAll('.cta-footer__list a').length).toBe(2);
        expect(el().querySelector('nav')?.getAttribute('aria-label')).toBe('Footer');
    });

    it('hides the wordmark from assistive technology', () => {
        fixture.componentRef.setInput('wordmark', 'Lluc Llull');
        fixture.detectChanges();
        const wordmark = el().querySelector('.cta-footer__wordmark') as HTMLElement;
        expect(wordmark.getAttribute('aria-hidden')).toBe('true');
        expect(wordmark.textContent?.trim()).toBe('Lluc Llull');
    });

    it('scales the wordmark to the available width', () => {
        fixture.componentRef.setInput('wordmark', 'Lluc');
        fixture.detectChanges();
        const text = el().querySelector('.cta-footer__wordmark-text') as HTMLElement;
        const container = text.parentElement as HTMLElement;
        Object.defineProperty(container, 'clientWidth', { configurable: true, value: 1200 });
        Object.defineProperty(text, 'scrollWidth', { configurable: true, value: 300 });
        component.fitWordmark();
        expect(text.style.fontSize).toBe('400px');
    });

    it('renders nothing optional when inputs are empty', () => {
        fixture.detectChanges();
        expect(el().querySelector('.cta-footer__title')).toBeNull();
        expect(el().querySelector('.cta-footer__actions')).toBeNull();
        expect(el().querySelector('nav')).toBeNull();
        expect(el().querySelector('.cta-footer__wordmark')).toBeNull();
    });
});
