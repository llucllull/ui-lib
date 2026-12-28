import { Meta, StoryObj } from '@storybook/angular-vite';
import { external, internal, mailto, tel } from '../../.storybook/mocks';
import { CtaFooterComponent } from './cta-footer.component';

export default {
    title: 'Footers/CtaFooter',
    component: CtaFooterComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Footer de cierre con una llamada a la acción. El `wordmark` se escala para ocupar todo el ancho y queda cortado por el borde inferior.',
            },
        },
    },
    argTypes: {
        title: { control: 'text', description: 'Admite saltos de línea con `\\n`.' },
        actions: { control: 'object', description: 'La primera es el botón; el resto, enlaces.' },
        columns: { control: 'object', description: 'Hasta cuatro columnas de enlaces.' },
        legal: { control: 'text' },
        wordmark: { control: 'text' },
    },
} as Meta<CtaFooterComponent>;

type Story = StoryObj<CtaFooterComponent>;

const columns = [
    {
        title: 'Proyectos',
        items: [
            internal('Arima Hotel', '/es/projects/arima'),
            internal('Puro Group', '/es/projects/puro-group'),
            internal('CE Cardassar', '/es/projects/cardassar'),
            internal('UI Kit', '/es/projects/ui-kit'),
        ],
    },
    {
        title: 'Sitio',
        items: [internal('Sobre mí', '/es/about'), internal('Contacto', '/es/contact')],
    },
    {
        title: 'Legal',
        items: [internal('Aviso legal', '/es/legal'), internal('Privacidad', '/es/privacy'), internal('Cookies', '/es/cookies')],
    },
    {
        title: 'En otros sitios',
        items: [
            external('LinkedIn', 'https://www.linkedin.com/in/lluc-llull/'),
            external('GitHub', 'https://github.com/llucllull'),
        ],
    },
];

export const Default: Story = {
    args: {
        title: '¿Tienes un proyecto en mente?\nHablemos.',
        actions: [mailto('Escríbeme'), tel('+34 600 000 000')],
        columns,
        legal: '© 2026 Lluc Llull. Todos los derechos reservados.',
        wordmark: 'Lluc Llull',
    },
};

export const ShortWordmark: Story = {
    args: {
        ...Default.args,
        wordmark: 'Hola:',
    },
};

export const TwoColumns: Story = {
    args: {
        ...Default.args,
        columns: columns.slice(0, 2),
    },
};

export const WithoutWordmark: Story = {
    args: {
        ...Default.args,
        wordmark: undefined,
    },
};

export const OnlyCallToAction: Story = {
    args: {
        title: 'Te respondo en menos de un día.',
        actions: [mailto('hola@llucllull.dev')],
        wordmark: 'Contacto',
    },
};
