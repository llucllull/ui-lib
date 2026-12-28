import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { internal } from '../../.storybook/mocks';
import { EmptyStateComponent } from './empty-state.component';

export default {
    title: 'Feedback/EmptyState',
    component: EmptyStateComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Lo que se ve cuando no hay nada que mostrar: dice qué pasa y qué hacer. La acción puede ser un enlace (`button`) o un botón (`actionLabel` + `action`). `compact` para dentro de tarjetas o tablas.',
            },
        },
    },
} as Meta<EmptyStateComponent>;

type Story = StoryObj<EmptyStateComponent>;

export const Default: Story = {
    args: {
        icon: 'inbox',
        title: 'Todavía no hay documentos',
        text: 'Sube el primero y lo verá toda la directiva.',
        button: internal('Subir documento', '/es/documents/new', ''),
    },
};

export const NoResults: Story = {
    args: {
        icon: 'search',
        title: 'Sin resultados',
        text: 'No hay partidos que coincidan con "juvenil B". Prueba con otra categoría.',
        actionLabel: 'Borrar filtros',
    },
};

export const Compact: Story = {
    args: { ...NoResults.args, compact: true },
};
