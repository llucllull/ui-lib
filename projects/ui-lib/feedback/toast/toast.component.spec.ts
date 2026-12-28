import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastContainerComponent } from './toast.component';
import { TOAST_EXIT_MS, ToastService } from './toast.service';

describe('ToastService', () => {
    let service: ToastService;

    beforeEach(() => {
        vi.useFakeTimers();
        service = TestBed.inject(ToastService);
    });

    afterEach(() => vi.useRealTimers());

    it('adds toasts and removes them after their duration', () => {
        service.success('Guardado', { duration: 1000 });
        expect(service.toasts().length).toBe(1);
        expect(service.toasts()[0].variant).toBe('success');
        vi.advanceTimersByTime(1000);
        expect(service.toasts()[0].leaving).toBe(true);
        vi.advanceTimersByTime(TOAST_EXIT_MS);
        expect(service.toasts().length).toBe(0);
    });

    it('keeps errors until they are dismissed', () => {
        const id = service.error('No se ha podido guardar');
        vi.advanceTimersByTime(60000);
        expect(service.toasts().length).toBe(1);
        service.dismiss(id);
        vi.advanceTimersByTime(TOAST_EXIT_MS);
        expect(service.toasts().length).toBe(0);
    });

    it('pauses and resumes the timer', () => {
        const id = service.info('Copiado', { duration: 2000 });
        vi.advanceTimersByTime(1500);
        service.pause(id);
        vi.advanceTimersByTime(10000);
        expect(service.toasts()[0].leaving).toBe(false);
        service.resume(id);
        vi.advanceTimersByTime(1000);
        expect(service.toasts()[0].leaving).toBe(true);
    });

    it('closes the oldest toast when there are too many', () => {
        service.max = 2;
        const first = service.info('1');
        service.info('2');
        service.info('3');
        expect(service.toasts().find((t) => t.id === first)?.leaving).toBe(true);
    });
});

describe('ToastContainerComponent', () => {
    let fixture: ComponentFixture<ToastContainerComponent>;
    let service: ToastService;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [ToastContainerComponent] }).compileComponents();
        fixture = TestBed.createComponent(ToastContainerComponent);
        service = TestBed.inject(ToastService);
        fixture.detectChanges();
    });

    it('renders a live region that exists before any toast', () => {
        const region = el().querySelector('.toasts')!;
        expect(region.getAttribute('aria-live')).toBe('polite');
        expect(region.children.length).toBe(0);
    });

    it('renders toasts with role alert only for errors', () => {
        service.success('Guardado');
        service.error('Error al guardar', { title: 'Error' });
        fixture.detectChanges();
        const toasts = el().querySelectorAll('.toast');
        expect(toasts.length).toBe(2);
        expect(toasts[0].hasAttribute('role')).toBe(false);
        expect(toasts[1].getAttribute('role')).toBe('alert');
        expect(toasts[1].querySelector('.toast__title')?.textContent).toBe('Error');
        expect(toasts[1].querySelector('.toast__timer')).toBeNull();
    });

    it('runs the action and closes the toast', () => {
        const handler = vi.fn();
        service.info('Elemento eliminado', { action: { label: 'Deshacer', handler } });
        fixture.detectChanges();
        (el().querySelector('.toast__action') as HTMLButtonElement).click();
        fixture.detectChanges();
        expect(handler).toHaveBeenCalledOnce();
        expect(el().querySelector('.toast')?.classList).toContain('is-leaving');
    });
});
