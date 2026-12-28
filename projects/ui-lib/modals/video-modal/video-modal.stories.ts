import { Meta, StoryObj } from '@storybook/angular-vite';
import { fn } from 'storybook/test';
import { VideoModalComponent } from './video-modal.component';

export default {
    title: 'Modals/VideoModal',
    component: VideoModalComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Reproductor a pantalla completa. Con un enlace de YouTube usa youtube-nocookie; con Vimeo, el modo sin seguimiento; con un `.mp4`/`.webm`, el reproductor nativo. Cualquier otra URL muestra un aviso en lugar de incrustarla.',
            },
            story: { height: '600px' },
        },
    },
    argTypes: {
        url: { control: 'text' },
        title: { control: 'text' },
        closing: { control: 'boolean' },
        close: { action: 'close', table: { category: 'Outputs' } },
    },
    args: { close: fn(), closed: fn() },
} as Meta<VideoModalComponent>;

type Story = StoryObj<VideoModalComponent>;

export const YouTube: Story = {
    args: { url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', title: 'Big Buck Bunny' },
};

export const Vimeo: Story = {
    args: { url: 'https://vimeo.com/76979871', title: 'The New Vimeo Player' },
};

export const UnsupportedLink: Story = {
    args: { url: 'https://example.com/not-a-video', title: 'Enlace no compatible' },
};
