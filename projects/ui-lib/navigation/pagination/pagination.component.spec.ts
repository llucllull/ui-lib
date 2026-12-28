import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationComponent, paginationRange } from './pagination.component';

describe('paginationRange', () => {
    it('lists every page when they fit', () => {
        expect(paginationRange(2, 5)).toEqual([1, 2, 3, 4, 5]);
        expect(paginationRange(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });

    it('adds gaps around the current page and keeps a fixed length', () => {
        expect(paginationRange(1, 20)).toEqual([1, 2, 3, 4, 5, 'ellipsis', 20]);
        expect(paginationRange(10, 20)).toEqual([1, 'ellipsis', 9, 10, 11, 'ellipsis', 20]);
        expect(paginationRange(20, 20)).toEqual([1, 'ellipsis', 16, 17, 18, 19, 20]);
        expect(paginationRange(10, 20, 2)).toEqual([1, 'ellipsis', 8, 9, 10, 11, 12, 'ellipsis', 20]);
    });

    it('clamps out-of-range pages and handles empty totals', () => {
        expect(paginationRange(99, 3)).toEqual([1, 2, 3]);
        expect(paginationRange(1, 0)).toEqual([]);
    });
});

describe('PaginationComponent', () => {
    let fixture: ComponentFixture<PaginationComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [PaginationComponent] }).compileComponents();
        fixture = TestBed.createComponent(PaginationComponent);
        fixture.componentRef.setInput('totalPages', 12);
        fixture.componentRef.setInput('page', 6);
        fixture.detectChanges();
    });

    it('marks the current page and labels each button', () => {
        const current = el().querySelector('[aria-current="page"]')!;
        expect(current.textContent?.trim()).toBe('6');
        expect(current.getAttribute('aria-label')).toBe('Página 6');
        expect(el().querySelector('nav')?.getAttribute('aria-label')).toBe('Paginación');
        expect(el().querySelectorAll('.pagination__gap').length).toBe(2);
    });

    it('emits the requested page and ignores the current one', () => {
        const spy = vi.fn();
        fixture.componentInstance.pageChange.subscribe(spy);
        const steps = el().querySelectorAll<HTMLButtonElement>('.pagination__step');
        steps[1].click();
        expect(spy).toHaveBeenLastCalledWith(7);
        (el().querySelector('[aria-current="page"]') as HTMLButtonElement).click();
        expect(spy).toHaveBeenCalledTimes(1);
    });

    it('disables previous on the first page', () => {
        fixture.componentRef.setInput('page', 1);
        fixture.detectChanges();
        expect(el().querySelectorAll<HTMLButtonElement>('.pagination__step')[0].disabled).toBe(true);
    });

    it('renders nothing with a single page', () => {
        fixture.componentRef.setInput('totalPages', 1);
        fixture.detectChanges();
        expect(el().querySelector('nav')).toBeNull();
    });
});
