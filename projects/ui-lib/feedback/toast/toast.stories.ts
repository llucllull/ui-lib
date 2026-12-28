import { Component, Input } from '@angular/core';
import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { ToastPosition } from './toast.interface';
import { ToastContainerComponent } from './toast.component';
import { ToastService } from './toast.service';

@Component({
    selector: 'toast-demo',
    imports: [ToastContainerComponent],
    template: `
        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; padding-block: 3rem">
            <button class="btn btn-primary" (click)="toast.success('Cambios guardados')">Guardar</button>
            <button class="btn btn-secondary" (click)="toast.info('Enlace copiado al portapapeles')">Copiar enlace</button>
            <button class="btn btn-secondary" (click)="remove()">Eliminar documento</button>
            <button class="btn btn-secondary" (click)="toast.warning('Quedan 2 plazas en el campus de verano', { title: 'Últimas plazas' })">Aviso</button>
            <button class="btn btn-secondary" (click)="toast.error('Comprueba la conexión y vuelve a intentarlo.', { title: 'No se ha podido guardar' })">Error</button>
        </div>
        <lib-toast-container [position]="position"></lib-toast-container>
    `,
})
class ToastDemoComponent {
    @Input() position: ToastPosition = 'bottom-right';
    constructor(readonly toast: ToastService) {}

    remove(): void {
        this.toast.info('Documento eliminado', { action: { label: 'Deshacer', handler: () => this.toast.success('Documento restaurado') } });
    }
}

export default {
    title: 'Feedback/Toast',
    component: ToastDemoComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Avisos temporales. Se lanzan desde `ToastService` (`toast.success(...)`, `toast.error(...)`) y los pinta `lib-toast-container`, que va una sola vez en el layout. Se pausan con el ratón o el foco encima; los errores no se cierran solos.\n\n```ts\nconstructor(private toast: ToastService) {}\nsave() { this.toast.success("Cambios guardados"); }\n```',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `<toast-demo class="col-span-full" [position]="position"></toast-demo>`,
    }),
    argTypes: {
        position: { control: 'inline-radio', options: ['bottom-right', 'bottom-center', 'top-right'] },
    },
} as Meta<ToastDemoComponent>;

type Story = StoryObj<ToastDemoComponent>;

export const Playground: Story = {
    args: { position: 'bottom-right' },
};

export const ShowToast: Story = {
    args: { position: 'bottom-center' },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Eliminar documento' }));
        await waitFor(() => expect(canvas.getByText('Documento eliminado')).toBeVisible());
        await userEvent.click(canvas.getByRole('button', { name: 'Deshacer' }));
        await waitFor(() => expect(canvas.getByText('Documento restaurado')).toBeVisible());
    },
};
