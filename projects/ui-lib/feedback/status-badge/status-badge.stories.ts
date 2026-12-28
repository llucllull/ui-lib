import { Meta, StoryObj } from '@storybook/angular-vite';
import { StatusBadgeComponent } from './status-badge.component';

export default {
    title: 'Feedback/StatusBadge',
    component: StatusBadgeComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Etiqueta de estado: un cuadrado de color y el texto. El texto siempre dice el estado, el color solo lo refuerza. Con `live` el cuadrado late (en directo, desplegando…).',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `<div class="col-span-full" style="padding-block: 3rem"><lib-status-badge [status]="status" [label]="label" [live]="live"></lib-status-badge></div>`,
    }),
    argTypes: {
        status: { control: 'inline-radio', options: ['neutral', 'info', 'success', 'warning', 'error'] },
    },
} as Meta<StatusBadgeComponent>;

type Story = StoryObj<StatusBadgeComponent>;

export const Default: Story = {
    args: { status: 'success', label: 'Publicado', live: false },
};

export const Live: Story = {
    args: { status: 'error', label: 'En directo', live: true },
};

export const AllStatuses: Story = {
    render: () => ({
        template: `
            <div class="col-span-full" style="display: flex; flex-wrap: wrap; gap: 0.75rem; padding-block: 3rem">
                <lib-status-badge status="neutral" label="Borrador"></lib-status-badge>
                <lib-status-badge status="info" label="En revisión"></lib-status-badge>
                <lib-status-badge status="success" label="Publicado"></lib-status-badge>
                <lib-status-badge status="warning" label="Caduca pronto"></lib-status-badge>
                <lib-status-badge status="error" label="Error al desplegar"></lib-status-badge>
                <lib-status-badge status="info" label="Desplegando" [live]="true"></lib-status-badge>
            </div>
        `,
    }),
};
