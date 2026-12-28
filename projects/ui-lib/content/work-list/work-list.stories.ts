import { Meta, StoryObj } from '@storybook/angular-vite';
import { external, image, internal } from '../../.storybook/mocks';
import { WorkListComponent } from './work-list.component';

export default {
    title: 'Content/WorkList',
    component: WorkListComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Lista de trabajos actuales con títulos grandes. Con ratón, la imagen de cada trabajo sigue al cursor; en táctil o con movimiento reducido no aparece. En el Notion era "currently working".',
            },
        },
    },
    argTypes: {
        items: { control: 'object', description: '`{ title, text, link, image }[]`' },
    },
} as Meta<WorkListComponent>;

type Story = StoryObj<WorkListComponent>;

export const Default: Story = {
    args: {
        title: 'Trabajos',
        intro: 'En lo que estoy trabajando ahora mismo.',
        items: [
            { title: 'cardassar-web', text: 'La web del club, con resultados automáticos y un área privada para los documentos.', link: external('Ver', 'https://cardassar-web.vercel.app'), image: image('hero-01.svg', '') },
            { title: 'ui-lib', text: 'Mi librería de componentes Angular, publicada en npm.', link: external('Ver', 'https://storybook.llucllull.dev'), image: image('square-01.svg', '') },
            { title: 'llucllull.dev', text: 'Este portfolio: Angular 22, prerenderizado en tres idiomas.', link: internal('Ver', '/es'), image: image('landscape-01.svg', '') },
        ],
    },
};

export const WithoutLinks: Story = {
    args: {
        ...Default.args,
        items: (Default.args!.items ?? []).map(({ title, text }) => ({ title, text })),
    },
};
