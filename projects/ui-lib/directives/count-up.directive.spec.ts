import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CountUpDirective, parseCountUp } from './count-up.directive';

describe('parseCountUp', () => {
    it('splits prefix, number and suffix', () => {
        expect(parseCountUp('+5000')).toEqual({ prefix: '+', value: 5000, decimals: 0, suffix: '' });
        expect(parseCountUp('10 años')).toEqual({ prefix: '', value: 10, decimals: 0, suffix: ' años' });
        expect(parseCountUp('98,5%')).toEqual({ prefix: '', value: 98.5, decimals: 1, suffix: '%' });
    });

    it('reads grouped thousands as integers', () => {
        expect(parseCountUp('5.000 visitas')?.value).toBe(5000);
        expect(parseCountUp('1,250,000')?.value).toBe(1250000);
    });

    it('returns null when there is nothing to count', () => {
        expect(parseCountUp('A a Z')).toBeNull();
        expect(parseCountUp('')).toBeNull();
    });
});

@Component({
    imports: [CountUpDirective],
    template: `<span [countUp]="value()"></span>`,
})
class HostComponent {
    value = signal('+5000');
}

describe('CountUpDirective', () => {
    const originalIO = globalThis.IntersectionObserver;
    let callback: IntersectionObserverCallback | undefined;

    beforeEach(() => {
        callback = undefined;
        (globalThis as any).IntersectionObserver = class {
            constructor(cb: IntersectionObserverCallback) {
                callback = cb;
            }
            observe() {}
            disconnect() {}
        };
    });

    afterEach(() => {
        if (originalIO) (globalThis as any).IntersectionObserver = originalIO;
        else delete (globalThis as any).IntersectionObserver;
        vi.useRealTimers();
    });

    it('keeps the final text in aria-label and starts from zero', () => {
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        const span = fixture.nativeElement.querySelector('span') as HTMLElement;
        expect(span.getAttribute('aria-label')).toBe('+5000');
        expect(span.textContent).toBe('+0');
    });

    it('counts up to the final text once visible', async () => {
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        const span = fixture.nativeElement.querySelector('span') as HTMLElement;
        callback?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
        await vi.waitFor(() => expect(span.textContent).toBe('+5000'), { timeout: 3000 });
    });

    it('shows text without numbers as is', () => {
        const fixture = TestBed.createComponent(HostComponent);
        fixture.componentInstance.value.set('A a Z');
        fixture.detectChanges();
        expect(fixture.nativeElement.querySelector('span').textContent).toBe('A a Z');
        expect(callback).toBeUndefined();
    });
});
