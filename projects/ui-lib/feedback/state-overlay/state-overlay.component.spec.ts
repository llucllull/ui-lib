import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { OverlayState } from './state-overlay.interface';
import { StateOverlayComponent } from './state-overlay.component';

@Component({
    imports: [StateOverlayComponent],
    template: `
        <lib-state-overlay [state]="state()" [labels]="{ retry: 'Probar otra vez' }" (retry)="retries = retries + 1">
            <button class="content">Tabla</button>
        </lib-state-overlay>
    `,
})
class HostComponent {
    state = signal<OverlayState>('idle');
    retries = 0;
}

describe('StateOverlayComponent', () => {
    const setup = () => {
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        return { fixture, el: fixture.nativeElement as HTMLElement };
    };

    it('leaves the content alone while idle', () => {
        const { el } = setup();
        expect(el.querySelector('.state-overlay__layer')).toBeNull();
        expect(el.querySelector('.state-overlay__content')?.hasAttribute('inert')).toBe(false);
        expect(el.querySelector('.state-overlay')?.getAttribute('aria-busy')).toBe('false');
    });

    it('marks the region busy and the content inert while loading', () => {
        const { fixture, el } = setup();
        fixture.componentInstance.state.set('loading');
        fixture.detectChanges();
        expect(el.querySelector('.state-overlay')?.getAttribute('aria-busy')).toBe('true');
        expect(el.querySelector('.state-overlay__content')?.hasAttribute('inert')).toBe(true);
        expect(el.querySelector('.state-overlay__layer')?.getAttribute('role')).toBe('status');
        expect(el.querySelector('.state-overlay__message')?.textContent).toBe('Cargando…');
        expect(el.querySelector('.content')).toBeTruthy();
    });

    it('shows an alert with retry on error, using custom labels', () => {
        const { fixture, el } = setup();
        fixture.componentInstance.state.set('error');
        fixture.detectChanges();
        expect(el.querySelector('.state-overlay__layer')?.getAttribute('role')).toBe('alert');
        const retry = el.querySelector('.state-overlay__retry') as HTMLButtonElement;
        expect(retry.textContent).toBe('Probar otra vez');
        retry.click();
        expect(fixture.componentInstance.retries).toBe(1);
    });
});
