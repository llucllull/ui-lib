import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DRAWER_EXIT_MS, DrawerComponent } from './drawer.component';

@Component({
    imports: [DrawerComponent],
    template: `
        <button class="opener" (click)="open.set(true)">Filtros</button>
        <lib-drawer title="Filtros" [open]="open()" (closed)="open.set(false)">
            <button class="inside">Aplicar</button>
            <div drawerFooter><button class="footer-btn">Limpiar</button></div>
        </lib-drawer>
    `,
})
class HostComponent {
    open = signal(false);
}

describe('DrawerComponent', () => {
    const setup = () => {
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        return { fixture, el: fixture.nativeElement as HTMLElement };
    };

    afterEach(() => vi.useRealTimers());

    it('renders nothing while closed', () => {
        const { el } = setup();
        expect(el.querySelector('[role="dialog"]')).toBeNull();
    });

    it('opens as a labelled modal dialog with projected body and footer', () => {
        const { fixture, el } = setup();
        fixture.componentInstance.open.set(true);
        fixture.detectChanges();
        const dialog = el.querySelector('[role="dialog"]')!;
        expect(dialog.getAttribute('aria-modal')).toBe('true');
        expect(el.querySelector(`#${dialog.getAttribute('aria-labelledby')}`)?.textContent).toBe('Filtros');
        expect(el.querySelector('.drawer__body .inside')).toBeTruthy();
        expect(el.querySelector('.drawer__footer .footer-btn')).toBeTruthy();
    });

    it('asks to close from the backdrop and the close button', () => {
        const { fixture, el } = setup();
        fixture.componentInstance.open.set(true);
        fixture.detectChanges();
        (el.querySelector('.drawer__backdrop') as HTMLElement).click();
        expect(fixture.componentInstance.open()).toBe(false);

        fixture.componentInstance.open.set(true);
        fixture.detectChanges();
        (el.querySelector('.drawer__close') as HTMLButtonElement).click();
        expect(fixture.componentInstance.open()).toBe(false);
    });

    it('plays the exit animation before removing the panel', () => {
        vi.useFakeTimers();
        const { fixture, el } = setup();
        fixture.componentInstance.open.set(true);
        fixture.detectChanges();
        fixture.componentInstance.open.set(false);
        fixture.detectChanges();
        expect(el.querySelector('.drawer')?.classList).toContain('is-closing');
        vi.advanceTimersByTime(DRAWER_EXIT_MS + 60);
        fixture.detectChanges();
        expect(el.querySelector('.drawer')).toBeNull();
    });
});
