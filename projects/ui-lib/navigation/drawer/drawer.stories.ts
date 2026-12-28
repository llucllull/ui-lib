import { Component, Input, signal } from '@angular/core';
import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { DrawerPosition } from './drawer.interface';
import { DrawerComponent } from './drawer.component';

@Component({
    selector: 'drawer-demo',
    imports: [DrawerComponent],
    template: `
        <div style="padding-block: 3rem">
            <button class="btn btn-primary" (click)="open.set(true)">Filtrar partidos</button>
        </div>
        <lib-drawer title="Filtros" [position]="position" [size]="size" [open]="open()" (closed)="open.set(false)">
            <fieldset style="border: 0; margin: 0; padding: 0; display: grid; gap: 0.75rem">
                <legend style="font-weight: 600; margin-bottom: 0.75rem">Categoría</legend>
                <label><input type="checkbox" checked /> Primer equipo</label>
                <label><input type="checkbox" /> Juvenil</label>
                <label><input type="checkbox" /> Cadete</label>
                <label><input type="checkbox" /> Infantil</label>
            </fieldset>
            <div drawerFooter style="display: flex; gap: 0.75rem; justify-content: flex-end">
                <button class="btn btn-secondary" (click)="open.set(false)">Cancelar</button>
                <button class="btn btn-primary" (click)="open.set(false)">Aplicar filtros</button>
            </div>
        </lib-drawer>
    `,
})
class DrawerDemoComponent {
    @Input() position: DrawerPosition = 'right';
    @Input() size = 'min(26rem, 100vw)';
    readonly open = signal(false);
}

export default {
    title: 'Navigation/Drawer',
    component: DrawerComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Panel lateral o inferior por encima de la página. Lleva el foco dentro (directiva `focusTrap`), bloquea el scroll y se cierra con Escape, con la X o pulsando fuera: en los tres casos emite `closed` y el padre pone `open` a false. Lo que lleve `drawerFooter` queda fijo abajo.',
            },
        },
    },
    render: (args) => ({
        props: args,
        moduleMetadata: { imports: [DrawerDemoComponent] },
        template: `<drawer-demo class="col-span-full" [position]="position" [size]="size"></drawer-demo>`,
    }),
    argTypes: {
        position: { control: 'inline-radio', options: ['right', 'left', 'bottom'] },
    },
} as Meta<DrawerComponent>;

type Story = StoryObj<DrawerComponent>;

export const Right: Story = {
    args: { position: 'right', size: 'min(26rem, 100vw)' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Filtrar partidos' }));
        const dialog = await canvas.findByRole('dialog', { name: 'Filtros' });
        await waitFor(() => expect(dialog).toBeVisible());
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(canvas.queryByRole('dialog')).toBeNull());
    },
};

export const Left: Story = {
    args: { position: 'left', size: 'min(22rem, 100vw)' },
};

export const Bottom: Story = {
    args: { position: 'bottom', size: '50vh' },
};
