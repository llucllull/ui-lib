import { Meta, StoryObj } from '@storybook/angular-vite';
import { partnerLogos } from '../../.storybook/mocks';
import { PartnersSectionComponent } from './partners-section.component';

export default {
    title: 'Content/PartnersSection',
    component: PartnersSectionComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Logos de clientes en rejilla con líneas o en una cinta que se mueve sola (se para con el ratón encima y queda quieta con movimiento reducido). Los logos van en gris y recuperan el color al pasar por encima. Las marcas de la story son inventadas.',
            },
        },
    },
    argTypes: {
        variant: { control: 'inline-radio', options: ['grid', 'marquee'] },
        partners: { control: 'object', description: '`{ name, image, url }[]`' },
    },
} as Meta<PartnersSectionComponent>;

type Story = StoryObj<PartnersSectionComponent>;

export const Grid: Story = {
    args: {
        title: 'Han confiado en mí',
        text: 'Empresas, clubes y comercios de Mallorca con los que he trabajado.',
        partners: partnerLogos.map((partner, i) => (i < 2 ? { ...partner, url: 'https://example.com' } : partner)),
        variant: 'grid',
    },
};

export const Marquee: Story = {
    args: { ...Grid.args, variant: 'marquee' },
};
