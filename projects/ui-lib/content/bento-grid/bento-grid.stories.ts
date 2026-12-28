import { Meta, StoryObj } from '@storybook/angular-vite';
import { internal } from '../../.storybook/mocks';
import { BentoGridComponent } from './bento-grid.component';

export default {
    title: 'Content/BentoGrid',
    component: BentoGridComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Cifras en tarjetas de colores (`highlight`, `primary`, `dark`, `surface`) y tamaños (`regular`, `wide`, `tall`). Los números cuentan desde 0 al entrar en pantalla con la directiva `countUp`; el valor final siempre está en `aria-label`.',
            },
        },
    },
    argTypes: {
        items: { control: 'object', description: '`{ value, text, tone, size, button }[]`' },
    },
} as Meta<BentoGridComponent>;

type Story = StoryObj<BentoGridComponent>;

export const Default: Story = {
    args: {
        title: 'En cifras',
        items: [
            { value: '6 años', text: 'haciendo webs para empresas y clubes', tone: 'highlight', size: 'tall' },
            { value: '48', text: 'proyectos publicados desde 2020', tone: 'primary', size: 'wide' },
            { value: '14', text: 'componentes nuevos en la librería este año', tone: 'surface', size: 'tall', button: internal('Ver Storybook', '/storybook', '') },
            { value: '+5000', text: 'visitas al mes en la web del club', tone: 'dark' },
            { value: '3', text: 'idiomas en cada web', tone: 'surface' },
        ],
    },
};

export const Uniform: Story = {
    args: {
        items: [
            { value: '98%', text: 'Lighthouse de rendimiento', tone: 'surface' },
            { value: '0,8s', text: 'hasta el primer contenido', tone: 'surface' },
            { value: '100', text: 'accesibilidad', tone: 'highlight' },
            { value: '3', text: 'idiomas', tone: 'surface' },
        ],
    },
};
