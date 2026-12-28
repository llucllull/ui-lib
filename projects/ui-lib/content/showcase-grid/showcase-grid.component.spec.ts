import { TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { ShowcaseGridComponent } from './showcase-grid.component';

describe('ShowcaseGridComponent', () => {
    it('renders the header and each project with image, meta and link', async () => {
        await TestBed.configureTestingModule({ imports: [ShowcaseGridComponent] }).compileComponents();
        const fixture = TestBed.createComponent(ShowcaseGridComponent);
        fixture.componentRef.setInput('title', 'Proyectos');
        fixture.componentRef.setInput('button', { label: 'Ver todos', url: '/projects', linkType: LinkType.Internal });
        fixture.componentRef.setInput('items', [
            { title: 'Arima', meta: '2025', text: 'Hotel', image: { url: '/a.jpg', alt: 'Home de Arima' }, link: { label: 'Arima', url: '/projects/arima', linkType: LinkType.Internal } },
            { title: 'Pinar', image: { url: '/b.jpg', alt: 'Home de Pinar' } },
        ]);
        fixture.detectChanges();
        const el = fixture.nativeElement as HTMLElement;
        expect(el.querySelector('.showcase__more')?.getAttribute('href')).toBe('/projects');
        const items = el.querySelectorAll('.showcase__item');
        expect(items.length).toBe(2);
        expect(items[0].querySelector('img')?.getAttribute('alt')).toBe('Home de Arima');
        expect(items[0].querySelector('.showcase__name a')?.getAttribute('href')).toBe('/projects/arima');
        expect(items[0].querySelector('.showcase__meta')?.textContent).toBe('2025');
        expect(items[1].querySelector('a, .showcase__meta, .showcase__text')).toBeNull();
    });
});
