import { Meta, StoryObj } from '@storybook/angular-vite';
import { internal } from '../../.storybook/mocks';
import { FeatureGridComponent } from './feature-grid.component';

export default {
    title: 'Content/FeatureGrid',
    component: FeatureGridComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Características en columnas separadas por líneas: icono opcional, título, texto y etiqueta. Si una tiene `link`, toda la columna es clicable.',
            },
        },
    },
    argTypes: {
        items: { control: 'object', description: '`{ icon, title, text, tag, link }[]`' },
    },
} as Meta<FeatureGridComponent>;

type Story = StoryObj<FeatureGridComponent>;

export const Default: Story = {
    args: {
        pretitle: 'Qué incluye',
        button: internal('Ver servicios', '/es/services'),
        items: [
            { icon: 'search', title: 'SEO técnico', text: 'Prerender, sitemap y datos estructurados desde el primer día.', tag: 'Incluido' },
            { icon: 'refresh-cw', title: 'Contenido editable', text: 'Cambias textos e imágenes sin tocar el código.', tag: 'Incluido' },
            { icon: 'check', title: 'Accesibilidad', text: 'Teclado, contraste y lectores de pantalla revisados.', tag: 'Revisión' },
        ],
    },
};

export const WithLinks: Story = {
    args: {
        ...Default.args,
        items: (Default.args!.items ?? []).map((item) => ({ ...item, link: internal(item.title, '/es/services') })),
    },
};

export const TextOnly: Story = {
    args: {
        items: [
            { title: 'Automatizaciones', text: 'Tareas repetitivas resueltas por la web.' },
            { title: 'Portales', text: 'Un espacio privado para tus clientes.' },
            { title: 'Páginas', text: 'Cualquier tipo de contenido.' },
            { title: 'Integraciones', text: 'Conecta con las herramientas que ya usas.' },
        ],
    },
};
