import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkeletonComponent } from './skeleton.component';

describe('SkeletonComponent', () => {
    let fixture: ComponentFixture<SkeletonComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [SkeletonComponent] }).compileComponents();
        fixture = TestBed.createComponent(SkeletonComponent);
    });

    it('is hidden from assistive technology', () => {
        fixture.detectChanges();
        expect(el().getAttribute('aria-hidden')).toBe('true');
    });

    it('renders text lines with a shorter last line', () => {
        fixture.componentRef.setInput('lines', 4);
        fixture.detectChanges();
        const lines = el().querySelectorAll<HTMLElement>('.is-line');
        expect(lines.length).toBe(4);
        expect(lines[3].style.width).toBe('62%');
        expect(lines[0].style.width).toBe('100%');
    });

    it('renders circle, rect and card shapes', () => {
        fixture.componentRef.setInput('variant', 'circle');
        fixture.componentRef.setInput('width', '3rem');
        fixture.detectChanges();
        expect(el().querySelector('.skeleton.is-circle')).toBeTruthy();

        fixture.componentRef.setInput('variant', 'card');
        fixture.detectChanges();
        expect(el().querySelector('.skeleton__card .is-media')).toBeTruthy();
    });
});
