import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SnackbarComponent } from './snackbar.component';

describe('SnackbarComponent', () => {
    let fixture: ComponentFixture<SnackbarComponent>;
    let component: SnackbarComponent;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        vi.useFakeTimers();
        await TestBed.configureTestingModule({ imports: [SnackbarComponent] }).compileComponents();
        fixture = TestBed.createComponent(SnackbarComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('text', 'Documento eliminado');
        fixture.componentRef.setInput('actionLabel', 'Deshacer');
        fixture.componentRef.setInput('duration', 3000);
    });

    afterEach(() => vi.useRealTimers());

    it('keeps a live region even when closed', () => {
        fixture.detectChanges();
        expect(el().querySelector('.snackbar-region')?.getAttribute('aria-live')).toBe('polite');
        expect(el().querySelector('.snackbar')).toBeNull();
    });

    it('emits closed when the time runs out', () => {
        const closed = vi.fn();
        component.closed.subscribe(closed);
        fixture.componentRef.setInput('open', true);
        fixture.detectChanges();
        expect(el().querySelector('.snackbar__text')?.textContent).toBe('Documento eliminado');
        vi.advanceTimersByTime(3000);
        expect(closed).toHaveBeenCalledOnce();
    });

    it('emits action and closed when the action is pressed', () => {
        const action = vi.fn();
        const closed = vi.fn();
        component.action.subscribe(action);
        component.closed.subscribe(closed);
        fixture.componentRef.setInput('open', true);
        fixture.detectChanges();
        (el().querySelector('.snackbar__action') as HTMLButtonElement).click();
        expect(action).toHaveBeenCalledOnce();
        expect(closed).toHaveBeenCalledOnce();
    });

    it('pauses while hovered', () => {
        const closed = vi.fn();
        component.closed.subscribe(closed);
        fixture.componentRef.setInput('open', true);
        fixture.detectChanges();
        vi.advanceTimersByTime(2000);
        component.pause();
        vi.advanceTimersByTime(10000);
        expect(closed).not.toHaveBeenCalled();
        component.resume();
        vi.advanceTimersByTime(1500);
        expect(closed).toHaveBeenCalledOnce();
    });
});
