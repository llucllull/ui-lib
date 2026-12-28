import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { FeatureGridComponent } from './feature-grid.component';

describe('FeatureGridComponent', () => {
    let fixture: ComponentFixture<FeatureGridComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [FeatureGridComponent] }).compileComponents();
        fixture = TestBed.createComponent(FeatureGridComponent);
        fixture.componentRef.setInput('pretitle', 'Añadido hace poco');
        fixture.componentRef.setInput('button', { label: 'Ver todo', url: '/all', linkType: LinkType.Internal });
        fixture.componentRef.setInput('items', [
            { icon: 'search', title: 'Buscador', text: 'Encuentra cualquier página.', tag: 'Función', link: { label: 'Buscador', url: '/search', linkType: LinkType.Internal } },
            { title: 'Portales', text: 'Un espacio para clientes.' },
        ]);
        fixture.detectChanges();
    });

    it('renders the header with its link', () => {
        expect(el().querySelector('.feature-grid__pretitle')?.textContent).toBe('Añadido hace poco');
        expect(el().querySelector('.feature-grid__button')?.getAttribute('href')).toBe('/all');
    });

    it('renders each feature with optional icon, tag and link', () => {
        const items = el().querySelectorAll('.feature-grid__item');
        expect(items.length).toBe(2);
        expect(items[0].querySelector('.feature-grid__icon ui-icon')).toBeTruthy();
        expect(items[0].querySelector('.feature-grid__tag')?.textContent).toBe('Función');
        expect(items[0].querySelector('h3 a')?.getAttribute('href')).toBe('/search');
        expect(items[1].querySelector('.feature-grid__icon, .feature-grid__tag, a')).toBeNull();
    });
});
