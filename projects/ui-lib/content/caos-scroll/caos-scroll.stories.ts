import { Meta, StoryObj } from '@storybook/angular-vite';
import { editorialImages, internal, tileImages } from '../../.storybook/mocks';
import { CaosScrollComponent } from './caos-scroll.component';

export default {
    title: 'Content/CaosScroll',
    component: CaosScrollComponent,
    tags: ['autodocs'],
    parameters: {
        layout: 'fullscreen',
        docs: {
            description: {
                component:
                    'Titular central con hasta 10 imágenes repartidas alrededor que se mueven a velocidades distintas al hacer scroll. En móvil se ven las 6 primeras; con movimiento reducido se quedan quietas. Las imágenes son decorativas (`aria-hidden`).',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `
            <section class="col-span-full" style="min-height: 50vh"></section>
            <lib-caos-scroll [title]="title" [text]="text" [button]="button" [link]="link" [images]="images"></lib-caos-scroll>
            <section class="col-span-full" style="min-height: 60vh"></section>
        `,
    }),
} as Meta<CaosScrollComponent>;

type Story = StoryObj<CaosScrollComponent>;

export const Default: Story = {
    args: {
        title: 'Empecemos algo juntos',
        text: 'Una llamada de 30 minutos para ver qué necesitas, sin compromiso.',
        button: internal('Escríbeme', '/es/contact', ''),
        link: internal('Reservar una llamada', '/es/contact#call', ''),
        images: [...editorialImages, ...tileImages].slice(0, 10),
    },
};

export const FewImages: Story = {
    args: { ...Default.args, images: tileImages.slice(0, 4) },
};
