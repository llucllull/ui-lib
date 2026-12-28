import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StepperComponent } from './stepper.component';

describe('StepperComponent', () => {
    let fixture: ComponentFixture<StepperComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [StepperComponent] }).compileComponents();
        fixture = TestBed.createComponent(StepperComponent);
        fixture.componentRef.setInput('steps', [{ label: 'Datos' }, { label: 'Documentos', description: 'DNI y foto' }, { label: 'Pago' }, { label: 'Confirmación' }]);
        fixture.componentRef.setInput('current', 2);
        fixture.detectChanges();
    });

    it('marks done steps, the current step and the connectors', () => {
        const steps = el().querySelectorAll('.stepper__step');
        expect(steps[0].classList).toContain('is-done');
        expect(steps[1].classList).toContain('is-done');
        expect(steps[2].getAttribute('aria-current')).toBe('step');
        expect(steps[3].classList).not.toContain('is-done');
        expect(el().querySelectorAll('.stepper__line').length).toBe(3);
        expect(steps[0].querySelector('.stepper__sr')?.textContent).toBe('(completado)');
        expect(steps[2].querySelector('.stepper__marker')?.textContent?.trim()).toBe('3');
    });

    it('only lets you go back to done steps when clickable', () => {
        expect(el().querySelector('button')).toBeNull();
        fixture.componentRef.setInput('clickable', true);
        fixture.detectChanges();
        const buttons = el().querySelectorAll<HTMLButtonElement>('button.stepper__trigger');
        expect(buttons.length).toBe(2);
        const spy = vi.fn();
        fixture.componentInstance.stepChange.subscribe(spy);
        buttons[0].click();
        expect(spy).toHaveBeenCalledWith(0);
    });
});
