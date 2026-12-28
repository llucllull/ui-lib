import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TabComponent, TabsComponent } from './tabs.component';

@Component({
    imports: [TabsComponent, TabComponent],
    template: `
        <lib-tabs label="Temporada" [selectedIndex]="selected()" (selectedIndexChange)="changes.push($event)">
            <lib-tab label="Resultados"><p class="panel-a">Resultados</p></lib-tab>
            <lib-tab label="Clasificación" [disabled]="true"><p>Clasificación</p></lib-tab>
            <lib-tab label="Plantilla"><p class="panel-c">Plantilla</p></lib-tab>
        </lib-tabs>
    `,
})
class HostComponent {
    selected = signal(0);
    changes: number[] = [];
}

describe('TabsComponent', () => {
    const setup = async () => {
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        await fixture.whenStable();
        fixture.detectChanges();
        const el = fixture.nativeElement as HTMLElement;
        const tabs = () => [...el.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
        return { fixture, el, tabs };
    };

    it('wires tabs and panels with ARIA and roving tabindex', async () => {
        const { el, tabs } = await setup();
        expect(el.querySelector('[role="tablist"]')?.getAttribute('aria-label')).toBe('Temporada');
        expect(tabs().map((t) => t.getAttribute('aria-selected'))).toEqual(['true', 'false', 'false']);
        expect(tabs().map((t) => t.getAttribute('tabindex'))).toEqual(['0', '-1', '-1']);
        const panel = el.querySelector('[role="tabpanel"]')!;
        expect(panel.getAttribute('aria-labelledby')).toBe(tabs()[0].id);
        expect(tabs()[0].getAttribute('aria-controls')).toBe(panel.id);
        expect(el.querySelector('.panel-a')).toBeTruthy();
    });

    it('moves with the arrow keys, skipping disabled tabs and wrapping', async () => {
        const { fixture, el, tabs } = await setup();
        tabs()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
        fixture.detectChanges();
        expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
        expect(document.activeElement).toBe(tabs()[2]);
        expect(el.querySelector('.panel-c')).toBeTruthy();
        expect(fixture.componentInstance.changes).toEqual([2]);

        tabs()[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
        fixture.detectChanges();
        expect(tabs()[0].getAttribute('aria-selected')).toBe('true');

        tabs()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
        fixture.detectChanges();
        expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
    });

    it('selects on click and follows the selectedIndex input', async () => {
        const { fixture, tabs } = await setup();
        tabs()[2].click();
        fixture.detectChanges();
        expect(tabs()[2].getAttribute('aria-selected')).toBe('true');

        fixture.componentInstance.selected.set(1);
        fixture.detectChanges();
        // la 1 está deshabilitada: se queda en la siguiente habilitada
        expect(tabs()[2].getAttribute('aria-selected')).toBe('true');
        expect(tabs()[1].disabled).toBe(true);
    });
});
