import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ErrorBoundaryComponent } from './error-boundary.component';

@Component({
    imports: [ErrorBoundaryComponent],
    template: `
        <lib-error-boundary [error]="error()" [showDetails]="details()" (retry)="retries = retries + 1">
            <p class="content">Resultados de la jornada</p>
        </lib-error-boundary>
    `,
})
class HostComponent {
    error = signal<unknown>(null);
    details = signal(false);
    retries = 0;
}

describe('ErrorBoundaryComponent', () => {
    const setup = () => {
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        return { fixture, el: fixture.nativeElement as HTMLElement };
    };

    it('shows the content while there is no error', () => {
        const { el } = setup();
        expect(el.querySelector('.content')).toBeTruthy();
        expect(el.querySelector('[role="alert"]')).toBeNull();
    });

    it('replaces the content with a fallback and retries', () => {
        const { fixture, el } = setup();
        fixture.componentInstance.error.set(new Error('Timeout'));
        fixture.detectChanges();
        expect(el.querySelector('.content')).toBeNull();
        expect(el.querySelector('[role="alert"] .error-boundary__title')?.textContent).toContain('No se ha podido cargar');
        expect(el.querySelector('details')).toBeNull();
        (el.querySelector('.error-boundary__retry') as HTMLButtonElement).click();
        expect(fixture.componentInstance.retries).toBe(1);
    });

    it('shows the technical message when asked', () => {
        const { fixture, el } = setup();
        fixture.componentInstance.error.set({ message: '500 Internal Server Error' });
        fixture.componentInstance.details.set(true);
        fixture.detectChanges();
        expect(el.querySelector('details pre')?.textContent).toBe('500 Internal Server Error');
    });

    it('does not treat false as an error', () => {
        const { fixture, el } = setup();
        fixture.componentInstance.error.set(false);
        fixture.detectChanges();
        expect(el.querySelector('.content')).toBeTruthy();
    });
});
