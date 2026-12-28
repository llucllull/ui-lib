import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FocusTrapDirective } from './focus-trap.directive';

@Component({
    imports: [FocusTrapDirective],
    template: `
        <button id="opener">Abrir</button>
        @if (open()) {
            <div focusTrap (focusTrapEscape)="escaped = true">
                <button id="first">Uno</button>
                <button id="last">Dos</button>
            </div>
        }
    `,
})
class HostComponent {
    open = signal(false);
    escaped = false;
}

describe('FocusTrapDirective', () => {
    let fixture: ComponentFixture<HostComponent>;
    const q = (sel: string) => fixture.nativeElement.querySelector(sel) as HTMLElement;
    const tab = (shiftKey = false) =>
        q('[focustrap]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey, bubbles: true, cancelable: true }));

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [HostComponent] }).compileComponents();
        fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        document.body.appendChild(fixture.nativeElement);
        q('#opener').focus();
        fixture.componentInstance.open.set(true);
        fixture.detectChanges();
    });

    afterEach(() => fixture.nativeElement.remove());

    it('moves focus inside and locks the page scroll', () => {
        expect(document.activeElement?.id).toBe('first');
        expect(document.body.style.overflow).toBe('hidden');
    });

    it('wraps Tab and Shift+Tab inside the container', () => {
        q('#last').focus();
        tab();
        expect(document.activeElement?.id).toBe('first');
        tab(true);
        expect(document.activeElement?.id).toBe('last');
    });

    it('emits on Escape', () => {
        q('[focustrap]').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        expect(fixture.componentInstance.escaped).toBe(true);
    });

    it('restores focus and scroll when it is destroyed', () => {
        fixture.componentInstance.open.set(false);
        fixture.detectChanges();
        expect(document.activeElement?.id).toBe('opener');
        expect(document.body.style.overflow).toBe('');
    });
});
