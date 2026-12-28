import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { ProgressBarComponent } from './progress-bar.component';

export default {
    title: 'Feedback/ProgressBar',
    component: ProgressBarComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full md:col-span-6" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Barra con `role="progressbar"` y `aria-valuenow`. Sin `value` es indeterminada. Con `segments` se pinta en bloques y el último bloque lleno va en el color de acento.',
            },
        },
    },
    argTypes: {
        value: { control: { type: 'range', min: 0, max: 100 } },
        segments: { control: { type: 'number', min: 0, max: 20 } },
    },
} as Meta<ProgressBarComponent>;

type Story = StoryObj<ProgressBarComponent>;

export const Default: Story = {
    args: { label: 'Subiendo documentos', value: 64, max: 100, showValue: true, segments: 0 },
};

export const Segmented: Story = {
    args: { label: 'Perfil completado', value: 3, max: 5, showValue: true, segments: 5 },
};

export const Indeterminate: Story = {
    args: { label: 'Preparando la exportación', value: null },
};
