import { Meta, StoryObj } from '@storybook/angular-vite';
import { portraitImage } from '../../.storybook/mocks';
import { TimelineComponent } from './timeline-item.component';

export default {
    title: 'Content/Timeline',
    component: TimelineComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Trayectoria en orden cronológico. Cada entrada es un `lib-timeline-item` (también se puede usar suelto). La imagen queda fija a la izquierda mientras se lee la lista.',
            },
        },
    },
    argTypes: {
        variant: { control: 'inline-radio', options: ['highlight', 'plain'] },
        items: { control: 'object', description: '`{ period, title, subtitle, text }[]`' },
    },
} as Meta<TimelineComponent>;

type Story = StoryObj<TimelineComponent>;

const items = [
    {
        period: '2023 – hoy',
        title: 'Front-end developer',
        subtitle: 'Clicktotravel',
        text: 'Webs multi-hotel con Angular y SSR: Puro Group, Arima, Blanco Formentera. Mantengo la librería de componentes compartida.',
    },
    {
        period: '2022 – 2023',
        title: 'Desarrollador web',
        subtitle: 'Freelance',
        text: 'Webs para comercios y clubes de Mallorca, de la maqueta al despliegue.',
    },
    {
        period: '2020 – 2022',
        title: 'Grado Superior DAW',
        subtitle: 'CIFP',
        text: 'Desarrollo de aplicaciones web. Proyecto final con Angular y Firebase.',
    },
];

export const Default: Story = {
    args: { title: 'Trayectoria', image: portraitImage, items, variant: 'highlight' },
};

export const Plain: Story = {
    args: { ...Default.args, variant: 'plain' },
};

export const WithoutImage: Story = {
    args: { title: 'Trayectoria', items, variant: 'plain' },
};
