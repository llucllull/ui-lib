import { Meta, StoryObj } from '@storybook/angular-vite';
import { image } from '../../.storybook/mocks';
import { ImageBlockComponent } from './image-block.component';

export default {
    title: 'Content/ImageBlock',
    component: ImageBlockComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Mosaico que mezcla tarjetas con una cifra grande y tarjetas de imagen. Los seis primeros elementos siguen una composición asimétrica fija (alto, estrecho, ancho / bajo, ancho, estrecho); en tablet y móvil pasan a dos y una columna.',
            },
        },
    },
    argTypes: {
        items: { control: 'object', description: '`{ value, suffix, text, image, tone }[]`' },
    },
} as Meta<ImageBlockComponent>;

type Story = StoryObj<ImageBlockComponent>;

export const Default: Story = {
    args: {
        items: [
            { text: 'Hasta cinco veces más rápida que la web anterior del club', value: '5x', tone: 'primary' },
            { image: image('square-01.svg', 'Detalle del panel de resultados') },
            { text: 'Precios por temporada o por partido, como decida la directiva', value: 'Socios', tone: 'surface' },
            { text: 'Compatible con los lectores de pantalla más usados', value: '100', suffix: '%', tone: 'surface' },
            { text: 'Del primer boceto al despliegue en Vercel', value: 'A a Z', tone: 'highlight' },
            { text: 'Coste de mantenimiento mensual del hosting', value: '0', suffix: '€', tone: 'dark' },
        ],
    },
};

export const WithMoreImages: Story = {
    args: {
        items: [
            { image: image('portrait-01.svg', 'Composición vertical'), text: 'Portada' },
            { text: 'Páginas', value: '24', tone: 'surface' },
            { image: image('landscape-01.svg', 'Sección del producto') },
            { text: 'Idiomas', value: '3', tone: 'highlight' },
            { image: image('wide-01.svg', 'Arquitectura') },
            { text: 'Despliegues', value: '312', tone: 'dark' },
        ],
    },
};
