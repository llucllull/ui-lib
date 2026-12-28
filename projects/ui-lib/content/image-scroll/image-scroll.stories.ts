import { Meta, StoryObj } from '@storybook/angular-vite';
import { image } from '../../.storybook/mocks';
import { ImageScrollComponent } from './image-scroll.component';

export default {
    title: 'Content/ImageScroll',
    component: ImageScrollComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Puntos a la izquierda e imagen fija a la derecha. El punto que cruza el centro de la pantalla se activa y la imagen cambia a la suya. En móvil cada punto muestra su imagen debajo.',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `
            <lib-image-scroll [title]="title" [intro]="intro" [items]="items"></lib-image-scroll>
            <section class="col-span-full" style="min-height: 60vh"></section>
        `,
    }),
    argTypes: {
        items: { control: 'object', description: '`{ title, text, image }[]`' },
    },
} as Meta<ImageScrollComponent>;

type Story = StoryObj<ImageScrollComponent>;

export const Default: Story = {
    args: {
        title: 'Cómo trabajo',
        intro: 'Cuatro cosas que no cambian, sea una web pequeña o una aplicación.',
        items: [
            { title: 'Rápida desde el primer día', text: 'Prerender, imágenes optimizadas en Cloudinary y nada de JavaScript que no haga falta.', image: image('hero-01.svg', 'Informe de rendimiento') },
            { title: 'Editable sin llamarme', text: 'Textos e imágenes salen de un JSON o un CMS. Cambiar una foto no necesita un despliegue.', image: image('detail-01.svg', 'Editor de contenido') },
            { title: 'Accesible de verdad', text: 'Se puede usar con teclado y lector de pantalla, y el contraste se revisa en los dos temas.', image: image('square-01.svg', 'Revisión de contraste') },
            { title: 'Componentes reutilizables', text: 'Lo que hago para un proyecto entra en la librería y lo aprovecha el siguiente.', image: image('landscape-01.svg', 'Storybook de la librería') },
        ],
    },
};
