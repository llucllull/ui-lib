import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertComponent } from './alert.component';

describe('AlertComponent', () => {
    let fixture: ComponentFixture<AlertComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [AlertComponent] }).compileComponents();
        fixture = TestBed.createComponent(AlertComponent);
        fixture.componentRef.setInput('title', 'Guardado');
        fixture.componentRef.setInput('text', 'Los cambios ya están publicados.');
    });

    it('uses role status for info and success', () => {
        fixture.componentRef.setInput('variant', 'success');
        fixture.detectChanges();
        const alert = el().querySelector('.alert')!;
        expect(alert.getAttribute('role')).toBe('status');
        expect(alert.getAttribute('data-variant')).toBe('success');
        expect(el().querySelector('.alert__title')?.textContent).toBe('Guardado');
    });

    it('uses role alert for warning and error', () => {
        fixture.componentRef.setInput('variant', 'error');
        fixture.detectChanges();
        expect(el().querySelector('.alert')?.getAttribute('role')).toBe('alert');
    });

    it('only shows the close button when dismissible and hides itself on click', () => {
        fixture.detectChanges();
        expect(el().querySelector('.alert__close')).toBeNull();

        fixture.componentRef.setInput('dismissible', true);
        fixture.detectChanges();
        const spy = vi.fn();
        fixture.componentInstance.dismissed.subscribe(spy);
        const close = el().querySelector('.alert__close') as HTMLButtonElement;
        expect(close.getAttribute('aria-label')).toBe('Cerrar aviso');
        close.click();
        fixture.detectChanges();
        expect(spy).toHaveBeenCalledOnce();
        expect(el().querySelector('.alert')).toBeNull();
    });
});
