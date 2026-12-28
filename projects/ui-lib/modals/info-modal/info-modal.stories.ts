import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { internal } from '../../.storybook/mocks';
import { InfoModalComponent } from './info-modal.component';

export default {
    title: 'Modals/InfoModal',
    component: InfoModalComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Diálogo centrado para información puntual: aviso, ayuda o confirmación. Mantiene el foco dentro, se cierra con Escape, el botón o el fondo, y emite `closed` al terminar la animación de salida.',
            },
            story: { height: '600px' },
        },
    },
    argTypes: {
        text: { control: 'text', description: 'Admite HTML básico.' },
        icon: { control: 'text', description: 'Nombre de ui-icon.' },
        actions: { control: 'object', description: 'La primera es la acción principal.' },
        closing: { control: 'boolean' },
        close: { action: 'close', table: { category: 'Outputs' } },
        closed: { action: 'closed', table: { category: 'Outputs' } },
        action: { action: 'action', table: { category: 'Outputs' } },
    },
    args: { close: fn(), closed: fn(), action: fn() },
} as Meta<InfoModalComponent>;

type Story = StoryObj<InfoModalComponent>;

export const Default: Story = {
    args: {
        icon: 'info',
        title: 'Disponible desde febrero',
        text: '<p>Ahora mismo estoy terminando dos proyectos. Si me escribes hoy, podemos empezar la primera semana de febrero.</p><p>Te respondo en menos de un día.</p>',
        actions: [internal('Escribirme', '/es/contact'), internal('Ver proyectos', '/es/projects')],
    },
};

export const OnlyText: Story = {
    args: {
        title: 'Sobre las cookies',
        text: '<p>Esta web solo usa cookies técnicas para recordar el idioma y el tema. No hay analítica ni publicidad.</p>',
    },
};

export const Closing: Story = {
    args: { ...Default.args, closing: true },
};

/** Escape cierra el diálogo. */
export const CloseWithEscape: Story = {
    args: Default.args,
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await waitFor(() => expect(canvas.getByRole('dialog')).toBeVisible());
        await userEvent.keyboard('{Escape}');
        await expect(args.close).toHaveBeenCalled();
    },
};
