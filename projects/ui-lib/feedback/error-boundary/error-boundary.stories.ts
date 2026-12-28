import { Meta, StoryObj, argsToTemplate, componentWrapperDecorator } from '@storybook/angular-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { ErrorBoundaryComponent } from './error-boundary.component';

export default {
    title: 'Feedback/ErrorBoundary',
    component: ErrorBoundaryComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full md:col-span-8" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Envuelve una sección. Sin `error` muestra el contenido; con error lo sustituye por un aviso con "Reintentar", para que un fallo no rompa el resto de la página. Angular no tiene error boundaries como React: el padre captura el error y lo pasa por `error`.',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `
            <lib-error-boundary ${argsToTemplate(args)}>
                <div style="padding: 2rem; background: var(--surface-primary)">Clasificación de la liga: contenido cargado correctamente.</div>
            </lib-error-boundary>
        `,
    }),
    argTypes: {
        error: { control: 'text' },
    },
} as Meta<ErrorBoundaryComponent>;

type Story = StoryObj<ErrorBoundaryComponent>;

export const WithError: Story = {
    args: { error: 'Timeout', retry: fn() },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole('alert')).toBeVisible();
        await userEvent.click(canvas.getByRole('button', { name: /Reintentar/ }));
        await expect(args.retry).toHaveBeenCalled();
    },
};

export const WithDetails: Story = {
    args: { error: 'GET /api/standings → 503 Service Unavailable', showDetails: true },
};

export const WithoutError: Story = {
    args: { error: null },
};
