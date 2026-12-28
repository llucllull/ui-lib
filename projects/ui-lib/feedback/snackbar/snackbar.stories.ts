import { Component } from '@angular/core';
import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { SnackbarComponent } from './snackbar.component';

@Component({
    selector: 'snackbar-demo',
    imports: [SnackbarComponent],
    template: `
        <div style="padding-block: 3rem">
            <p style="margin: 0 0 1rem">{{ deleted ? 'Acta de la asamblea (eliminada)' : 'Acta de la asamblea.pdf' }}</p>
            <button class="btn btn-secondary" [disabled]="deleted" (click)="remove()">Eliminar</button>
        </div>
        <lib-snackbar [open]="open" text="Documento eliminado" actionLabel="Deshacer" (action)="deleted = false" (closed)="open = false"></lib-snackbar>
    `,
})
class SnackbarDemoComponent {
    open = false;
    deleted = false;

    remove(): void {
        this.deleted = true;
        this.open = true;
    }
}

export default {
    title: 'Feedback/Snackbar',
    component: SnackbarComponent,
    tags: ['autodocs'],
    decorators: [],
    parameters: {
        docs: {
            description: {
                component:
                    'Un único mensaje abajo con una acción, típico de "Elemento eliminado · Deshacer". El padre abre con `open` y cierra al recibir `closed` (por tiempo, por la acción o con la X). A diferencia del toast, solo hay uno a la vez.',
            },
        },
    },
    argTypes: {
        duration: { control: 'number', description: 'Milisegundos visible. 0 = hasta que lo cierren.' },
    },
} as Meta<SnackbarComponent>;

type Story = StoryObj<SnackbarComponent>;

export const Open: Story = {
    args: { open: true, text: 'Partido añadido al calendario', actionLabel: 'Ver', duration: 0 },
};

export const UndoDemo: Story = {
    render: () => ({
        moduleMetadata: { imports: [SnackbarDemoComponent] },
        template: `<snackbar-demo class="col-span-full"></snackbar-demo>`,
    }),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Eliminar' }));
        await waitFor(() => expect(canvas.getByText('Documento eliminado')).toBeVisible());
        await userEvent.click(canvas.getByRole('button', { name: 'Deshacer' }));
        await expect(canvas.getByText('Acta de la asamblea.pdf')).toBeVisible();
    },
};
