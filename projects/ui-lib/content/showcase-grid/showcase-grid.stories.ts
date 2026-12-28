import { Meta, StoryObj } from '@storybook/angular-vite';
import { image, internal } from '../../.storybook/mocks';
import { ShowcaseGridComponent } from './showcase-grid.component';

export default {
    title: 'Content/ShowcaseGrid',
    component: ShowcaseGridComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Proyectos en dos columnas desiguales (7 + 5 y luego 5 + 7) con la estrecha desplazada. Si un proyecto tiene `link`, toda la tarjeta es clicable.',
            },
        },
    },
    argTypes: {
        items: { control: 'object', description: '`{ title, text, meta, image, link }[]`' },
    },
} as Meta<ShowcaseGridComponent>;

type Story = StoryObj<ShowcaseGridComponent>;

export const Default: Story = {
    args: {
        title: 'Proyectos',
        button: internal('Ver todos', '/es/projects', ''),
        items: [
            { title: 'CE Cardassar', meta: 'Web · 2026', text: 'Resultados automáticos y área privada de documentos para la directiva.', image: image('hero-01.svg', 'Home de la web del club'), link: internal('CE Cardassar', '/es/projects/cardassar', '') },
            { title: 'UI Kit', meta: 'Librería · 2026', text: 'Componentes Angular publicados en npm con Storybook.', image: image('portrait-01.svg', 'Portada del Storybook'), link: internal('UI Kit', '/es/projects/ui-kit', '') },
            { title: 'llucllull.dev', meta: 'Portfolio · 2025', text: 'Portfolio prerenderizado en tres idiomas.', image: image('mobile-01.svg', 'Portfolio en móvil'), link: internal('llucllull.dev', '/es/projects/portfolio', '') },
            { title: 'Hotel de ejemplo', meta: 'Web · 2024', text: 'Reserva directa y contenido editable.', image: image('landscape-01.svg', 'Home del hotel'), link: internal('Hotel de ejemplo', '/es/projects', '') },
        ],
    },
};

export const WithoutLinks: Story = {
    args: {
        items: (Default.args!.items ?? []).slice(0, 2).map(({ link, ...item }) => item),
    },
};
