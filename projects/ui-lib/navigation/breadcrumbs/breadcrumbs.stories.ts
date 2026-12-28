import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { expect, userEvent, within } from 'storybook/test';
import { internal } from '../../.storybook/mocks';
import { BreadcrumbsComponent } from './breadcrumbs.component';

export default {
    title: 'Navigation/Breadcrumbs',
    component: BreadcrumbsComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Ruta hasta la página actual. La última miga es la página (`aria-current="page"`) y no lleva enlace. Con más de `maxItems`, las intermedias se recogen en "…" y se despliegan al pulsarlo.',
            },
        },
    },
} as Meta<BreadcrumbsComponent>;

type Story = StoryObj<BreadcrumbsComponent>;

export const Default: Story = {
    args: {
        items: [internal('Inicio', '/es', ''), internal('Proyectos', '/es/projects', ''), internal('CE Cardassar', '/es/projects/cardassar', '')],
    },
};

export const Collapsed: Story = {
    args: {
        maxItems: 4,
        items: [
            internal('Inicio', '/es', ''),
            internal('Documentos', '/es/docs', ''),
            internal('Temporada 2026/27', '/es/docs/2026', ''),
            internal('Fútbol base', '/es/docs/2026/base', ''),
            internal('Juvenil A', '/es/docs/2026/base/juvenil-a', ''),
            internal('Autorizaciones de viaje', '/es/docs/2026/base/juvenil-a/viajes', ''),
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Mostrar la ruta completa' }));
        await expect(canvas.getByRole('link', { name: 'Fútbol base' })).toBeVisible();
    },
};
