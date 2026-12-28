import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { StepperComponent } from './stepper.component';

const steps = [
    { label: 'Datos del jugador', description: 'Nombre, fecha de nacimiento' },
    { label: 'Documentos', description: 'DNI y foto' },
    { label: 'Pago de la cuota', description: 'Tarjeta o transferencia' },
    { label: 'Confirmación' },
];

export default {
    title: 'Navigation/Stepper',
    component: StepperComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Pasos de un proceso. Los anteriores al actual salen completados (con texto oculto "completado" para lectores de pantalla) y el actual lleva `aria-current="step"`. Con `clickable` se puede volver a los completados. En móvil, el horizontal solo muestra el texto del paso actual.',
            },
        },
    },
    argTypes: {
        orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
        current: { control: { type: 'range', min: 0, max: 3 } },
    },
} as Meta<StepperComponent>;

type Story = StoryObj<StepperComponent>;

export const Horizontal: Story = {
    args: { steps, current: 2, orientation: 'horizontal', clickable: true },
};

export const Vertical: Story = {
    args: { steps, current: 1, orientation: 'vertical' },
};
