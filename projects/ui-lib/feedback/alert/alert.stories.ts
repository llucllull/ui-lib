import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { expect, userEvent, within } from 'storybook/test';
import { AlertComponent } from './alert.component';

export default {
    title: 'Feedback/Alert',
    component: AlertComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full md:col-span-7" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Aviso en línea. `error` y `warning` usan `role="alert"` y se anuncian al momento; `info` y `success` usan `role="status"`. Se puede proyectar contenido (un enlace, una lista) debajo del texto.',
            },
        },
    },
    argTypes: {
        variant: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    },
} as Meta<AlertComponent>;

type Story = StoryObj<AlertComponent>;

export const Info: Story = {
    args: { variant: 'info', title: 'Nueva temporada', text: 'El calendario de la 2026/27 se publica el 15 de julio.' },
};

export const Success: Story = {
    args: { variant: 'success', title: 'Documento subido', text: 'Ya lo puede ver toda la directiva.' },
};

export const Warning: Story = {
    args: { variant: 'warning', title: 'La sesión caduca en 5 minutos', text: 'Guarda los cambios para no perderlos.' },
};

export const ErrorVariant: Story = {
    name: 'Error',
    args: { variant: 'error', title: 'No se ha podido enviar el formulario', text: 'Revisa el correo electrónico e inténtalo de nuevo.' },
};

export const TextOnly: Story = {
    args: { variant: 'info', text: 'Los resultados se actualizan cada domingo a las 20:00.' },
};

export const Dismissible: Story = {
    args: { ...Info.args, dismissible: true },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Cerrar aviso' }));
        await expect(canvas.queryByRole('status')).toBeNull();
    },
};

export const WithContent: Story = {
    render: (args) => ({
        props: args,
        template: `
            <lib-alert variant="warning" title="Faltan dos documentos">
                <p style="margin: 0.25rem 0 0">Sube el <a href="#">certificado de la federación</a> y el <a href="#">seguro</a> antes del viernes.</p>
            </lib-alert>
        `,
    }),
};
