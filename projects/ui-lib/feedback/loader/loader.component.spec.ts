import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoaderComponent } from './loader.component';

describe('LoaderComponent', () => {
    let fixture: ComponentFixture<LoaderComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [LoaderComponent] }).compileComponents();
        fixture = TestBed.createComponent(LoaderComponent);
    });

    it('renders the squares loader with an accessible label', () => {
        fixture.detectChanges();
        const status = el().querySelector('.loader-squares')!;
        expect(status.getAttribute('role')).toBe('status');
        expect(status.querySelector('.loader-sr')?.textContent).toBe('Cargando');
        expect(status.querySelectorAll('.loader-squares__cell').length).toBe(9);
    });

    it('renders dots and bar variants', () => {
        fixture.componentRef.setInput('variant', 'dots');
        fixture.detectChanges();
        expect(el().querySelectorAll('.loader-dots__dot').length).toBe(3);
        fixture.componentRef.setInput('variant', 'bar');
        fixture.detectChanges();
        expect(el().querySelector('.loader-bar__fill')).toBeTruthy();
    });

    it('aims at the real progress, or ~92 while simulating, and 100 when done', () => {
        const loader = fixture.componentInstance;
        expect(loader.target()).toBe(92);
        loader.progress = 40;
        expect(loader.target()).toBe(40);
        loader.loading = false;
        expect(loader.target()).toBe(100);
    });

    it('counts to 100, exits and emits done when loading ends', async () => {
        // con movimiento reducido el contador salta al valor final sin animar
        const original = window.matchMedia;
        Object.defineProperty(window, 'matchMedia', { configurable: true, value: () => ({ matches: true }) });
        fixture = TestBed.createComponent(LoaderComponent);
        Object.defineProperty(window, 'matchMedia', { configurable: true, value: original });
        fixture.componentRef.setInput('variant', 'counter');
        fixture.componentRef.setInput('label', 'Cargando portfolio');
        fixture.detectChanges();
        const done = vi.fn();
        fixture.componentInstance.done.subscribe(done);
        const bar = el().querySelector('.loader-counter')!;
        expect(bar.getAttribute('role')).toBe('progressbar');
        expect(bar.getAttribute('aria-label')).toBe('Cargando portfolio');

        fixture.componentRef.setInput('loading', false);
        fixture.detectChanges();
        await vi.waitFor(() => expect(done).toHaveBeenCalledOnce());
        fixture.detectChanges();
        expect(el().querySelector('.loader-counter')).toBeNull();
    });
});
