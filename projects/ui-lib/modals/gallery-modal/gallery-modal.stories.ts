import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { editorialImages, image } from '../../.storybook/mocks';
import { GalleryModalComponent } from './gallery-modal.component';

export default {
    title: 'Modals/GalleryModal',
    component: GalleryModalComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Visor de imágenes a pantalla completa: contador, miniaturas, flechas, teclado (← →) y deslizar en móvil. El pie usa `texts.title` o, si no hay, el `alt` de cada imagen.',
            },
            story: { height: '700px' },
        },
    },
    argTypes: {
        images: { control: 'object' },
        startIndex: { control: { type: 'number', min: 0 } },
        labels: { control: 'object', description: 'Textos accesibles de los botones.' },
        closing: { control: 'boolean' },
        close: { action: 'close', table: { category: 'Outputs' } },
        indexChange: { action: 'indexChange', table: { category: 'Outputs' } },
    },
    args: { close: fn(), closed: fn(), indexChange: fn() },
} as Meta<GalleryModalComponent>;

type Story = StoryObj<GalleryModalComponent>;

const images = [
    image('hero-01.svg', 'Home del proyecto en escritorio'),
    image('mobile-01.svg', 'La misma home en móvil'),
    image('landscape-01.svg', 'Detalle de la sección de servicios'),
    ...editorialImages.slice(0, 5),
];

export const Default: Story = {
    args: { images, startIndex: 0 },
};

export const StartInTheMiddle: Story = {
    args: { images, startIndex: 3 },
};

export const SingleImage: Story = {
    args: { images: [images[0]] },
};

/** Las flechas del teclado cambian de imagen. */
export const KeyboardNavigation: Story = {
    args: Default.args,
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.keyboard('{ArrowRight}');
        await expect(args.indexChange).toHaveBeenCalledWith(1);
        await waitFor(() => expect(canvas.getByText('02')).toBeVisible());
    },
};
