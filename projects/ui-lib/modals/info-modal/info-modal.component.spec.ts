import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { InfoModalComponent } from './info-modal.component';

describe('InfoModalComponent', () => {
    let fixture: ComponentFixture<InfoModalComponent>;
    let component: InfoModalComponent;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [InfoModalComponent] }).compileComponents();
        fixture = TestBed.createComponent(InfoModalComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('title', 'Cookies');
        fixture.componentRef.setInput('text', '<p>Solo usamos cookies técnicas.</p>');
        fixture.componentRef.setInput('icon', 'info');
        fixture.componentRef.setInput('actions', [
            { label: 'Entendido', url: '#', linkType: LinkType.NoLink },
            { label: 'Política', url: '/privacy', linkType: LinkType.Internal },
        ]);
        fixture.detectChanges();
    });

    it('is an accessible dialog labelled by its title', () => {
        const dialog = el().querySelector('[role="dialog"]') as HTMLElement;
        expect(dialog.getAttribute('aria-modal')).toBe('true');
        expect(el().querySelector(`#${dialog.getAttribute('aria-labelledby')}`)?.textContent).toBe('Cookies');
        expect(el().querySelector('.info-modal__text p')?.textContent).toContain('cookies técnicas');
    });

    it('renders the first action as primary', () => {
        const actions = el().querySelectorAll('.info-modal__actions a');
        expect(actions[0].classList).toContain('btn-primary');
        expect(actions[1].classList).toContain('btn-link');
    });

    it('emits close from the button, the backdrop and Escape', () => {
        const close = vi.fn();
        component.close.subscribe(close);
        (el().querySelector('.info-modal__close') as HTMLElement).click();
        (el().querySelector('.info-modal__backdrop') as HTMLElement).click();
        el().querySelector('[role="dialog"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        expect(close).toHaveBeenCalledTimes(3);
    });

    it('emits the clicked action and closed after the exit transition', () => {
        const action = vi.fn();
        const closed = vi.fn();
        component.action.subscribe(action);
        component.closed.subscribe(closed);
        (el().querySelector('.info-modal__actions a') as HTMLElement).click();
        expect(action).toHaveBeenCalledWith(expect.objectContaining({ label: 'Entendido' }));

        fixture.componentRef.setInput('closing', true);
        fixture.detectChanges();
        expect(el().classList).toContain('is-closing');
        const panel = el().querySelector('.info-modal__panel') as HTMLElement;
        const event = new Event('transitionend') as TransitionEvent;
        Object.defineProperty(event, 'propertyName', { value: 'opacity' });
        panel.dispatchEvent(event);
        expect(closed).toHaveBeenCalled();
    });
});
