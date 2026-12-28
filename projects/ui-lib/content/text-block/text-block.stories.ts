import { Meta, StoryObj } from '@storybook/angular-vite';
import { TextBlockComponent } from './text-block.component';

export default {
    title: 'Content/TextBlock',
    component: TextBlockComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Texto grande que pasa de gris al color del texto a medida que se hace scroll (directiva `scrollTextReveal`). La variante `quote` lo muestra como cita con autor.',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `
            <section class="col-span-full" style="min-height: 60vh"></section>
            <lib-text-block [text]="text" [author]="author" [role]="role" [variant]="variant" [reveal]="reveal"></lib-text-block>
            <section class="col-span-full" style="min-height: 100vh"></section>
        `,
    }),
    argTypes: {
        variant: { control: 'inline-radio', options: ['text', 'quote'] },
        reveal: { control: 'boolean' },
    },
} as Meta<TextBlockComponent>;

type Story = StoryObj<TextBlockComponent>;

export const Default: Story = {
    args: {
        text: 'No hago páginas bonitas y ya está. Hago webs que se cargan rápido, que se pueden editar sin llamarme y que siguen funcionando dentro de dos años.',
        variant: 'text',
        reveal: true,
    },
};

export const Quote: Story = {
    args: {
        text: 'Antes pasábamos los resultados a mano cada domingo. Ahora la web se actualiza sola y solo nos preocupamos del partido.',
        author: 'Ana López',
        role: 'Cliente de ejemplo',
        variant: 'quote',
        reveal: true,
    },
};

export const WithoutReveal: Story = {
    args: { ...Default.args, reveal: false },
};
