import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { WorkListComponent } from './work-list.component';

describe('WorkListComponent', () => {
    let fixture: ComponentFixture<WorkListComponent>;
    let component: WorkListComponent;
    const el = () => fixture.nativeElement as HTMLElement;
    const items = [
        { title: 'arima.com', text: 'Hotel en Formentera', link: { label: 'Ver', url: 'https://arima.test', linkType: LinkType.External }, image: { url: '/a.jpg', alt: '' } },
        { title: 'cardassar.cat', meta: '2025 – 2026', text: 'Club de fútbol' },
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [WorkListComponent] }).compileComponents();
        fixture = TestBed.createComponent(WorkListComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('title', 'Trabajos');
        fixture.componentRef.setInput('intro', 'Lo último que he hecho.');
        fixture.componentRef.setInput('items', items);
        fixture.detectChanges();
    });

    it('renders numbered items, links when there is a url and headings otherwise', () => {
        expect([...el().querySelectorAll('.work-list__index')].map((i) => i.textContent)).toEqual(['01', '02']);
        const link = el().querySelector('a.work-list__name') as HTMLAnchorElement;
        expect(link.getAttribute('href')).toBe('https://arima.test');
        expect(link.getAttribute('target')).toBe('_blank');
        expect(el().querySelector('h3.work-list__name')?.textContent?.trim()).toBe('cardassar.cat');
    });

    it('shows the meta line next to the number only when there is one', () => {
        const metas = [...el().querySelectorAll('.work-list__meta')].map((m) => [...m.children].map((c) => c.textContent?.trim()));
        expect(metas).toEqual([['01'], ['02', '2025 – 2026']]);
    });

    it('keeps the preview hidden from assistive technology', () => {
        expect(el().querySelector('.work-list__preview')?.getAttribute('aria-hidden')).toBe('true');
    });

    it('only previews items with an image on devices that can hover', () => {
        (component as any).canPreview = true;
        component.onEnter(1);
        expect(component.activeIndex).toBeNull();
        component.onEnter(0);
        fixture.detectChanges();
        expect(el().querySelector('.work-list__preview')?.classList).toContain('is-visible');
        component.onLeave();
        fixture.detectChanges();
        expect(el().querySelector('.work-list__preview')?.classList).not.toContain('is-visible');
    });
});
