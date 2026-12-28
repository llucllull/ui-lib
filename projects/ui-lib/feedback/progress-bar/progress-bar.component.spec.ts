import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProgressBarComponent } from './progress-bar.component';

describe('ProgressBarComponent', () => {
    let fixture: ComponentFixture<ProgressBarComponent>;
    const bar = () => fixture.nativeElement.querySelector('[role="progressbar"]') as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [ProgressBarComponent] }).compileComponents();
        fixture = TestBed.createComponent(ProgressBarComponent);
        fixture.componentRef.setInput('label', 'Subiendo documentos');
    });

    it('exposes value, range and label to assistive technology', () => {
        fixture.componentRef.setInput('value', 3);
        fixture.componentRef.setInput('max', 4);
        fixture.detectChanges();
        expect(bar().getAttribute('aria-valuenow')).toBe('3');
        expect(bar().getAttribute('aria-valuemax')).toBe('4');
        expect(bar().getAttribute('aria-valuetext')).toBe('75%');
        const labelId = bar().getAttribute('aria-labelledby')!;
        expect(fixture.nativeElement.querySelector(`#${labelId}`)?.textContent).toBe('Subiendo documentos');
        expect(fixture.nativeElement.querySelector('.progress__value')?.textContent).toBe('75%');
    });

    it('clamps values outside the range', () => {
        fixture.componentRef.setInput('value', 140);
        fixture.detectChanges();
        expect(bar().getAttribute('aria-valuenow')).toBe('100');
    });

    it('is indeterminate without a value', () => {
        fixture.detectChanges();
        expect(bar().hasAttribute('aria-valuenow')).toBe(false);
        expect(bar().classList).toContain('is-indeterminate');
        expect(fixture.nativeElement.querySelector('.progress__value')).toBeNull();
    });

    it('fills segments proportionally', () => {
        fixture.componentRef.setInput('value', 50);
        fixture.componentRef.setInput('segments', 8);
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelectorAll('.progress__segment').length).toBe(8);
        expect(fixture.nativeElement.querySelectorAll('.progress__segment.is-filled').length).toBe(4);
    });
});
