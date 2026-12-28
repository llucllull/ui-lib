import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { navItems, socialItems } from '../../.storybook/mocks';
import { NavModalComponent } from './nav-modal.component';

export default {
    title: 'Modals/NavModal',
    component: NavModalComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Menú a pantalla completa para móvil: enlaces de navegación y redes. Emite `close` al cerrar o al pulsar un enlace.',
            },
            story: { height: '700px' },
        },
    },
    argTypes: {
        navItems: { control: 'object' },
        socialItems: { control: 'object' },
        closing: { control: 'boolean' },
        close: { action: 'close', table: { category: 'Outputs' } },
    },
    args: { close: fn() },
} as Meta<NavModalComponent>;

type Story = StoryObj<NavModalComponent>;

export const Default: Story = {
    args: { navItems, socialItems, closing: false },
};

export const WithoutSocials: Story = {
    args: { ...Default.args, socialItems: [] },
};

export const Closing: Story = {
    args: { ...Default.args, closing: true },
};

export const Mobile: Story = {
    args: { ...Default.args },
    globals: { viewport: { value: 'mobile', isRotated: false } },
};

export const CloseButton: Story = {
    args: { ...Default.args },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: /close menu/i }));
        await expect(args.close).toHaveBeenCalled();
    },
};
