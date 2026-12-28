import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { BreadcrumbsComponent } from './breadcrumbs.component';

describe('BreadcrumbsComponent', () => {
    let fixture: ComponentFixture<BreadcrumbsComponent>;
    const el = () => fixture.nativeElement as HTMLElement;
    const crumb = (label: string, url: string) => ({ label, url, linkType: LinkType.Internal });

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [BreadcrumbsComponent] }).compileComponents();
        fixture = TestBed.createComponent(BreadcrumbsComponent);
    });

    it('links every crumb but the last, which is the current page', () => {
        fixture.componentRef.setInput('items', [crumb('Inicio', '/es'), crumb('Proyectos', '/es/projects'), crumb('CE Cardassar', '/es/projects/cardassar')]);
        fixture.detectChanges();
        expect(el().querySelectorAll('a').length).toBe(2);
        expect(el().querySelector('[aria-current="page"]')?.textContent).toBe('CE Cardassar');
        expect(el().querySelector('nav')?.getAttribute('aria-label')).toBe('Migas de pan');
    });

    it('collapses the middle crumbs and expands them on demand', () => {
        fixture.componentRef.setInput('items', [crumb('Inicio', '/'), crumb('Docs', '/d'), crumb('Temporada', '/d/t'), crumb('Juvenil', '/d/t/j'), crumb('Actas', '/d/t/j/a')]);
        fixture.detectChanges();
        expect(el().querySelectorAll('li').length).toBe(4);
        (el().querySelector('.breadcrumbs__more') as HTMLButtonElement).click();
        fixture.detectChanges();
        expect(el().querySelectorAll('li').length).toBe(5);
        expect(el().querySelector('.breadcrumbs__more')).toBeNull();
    });
});
