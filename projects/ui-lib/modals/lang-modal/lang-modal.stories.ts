import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { langItems } from '../../.storybook/mocks';
import { LangModalComponent } from './lang-modal.component';

export default {
    title: 'Modals/LangModal',
    component: LangModalComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Modal a pantalla completa para elegir idioma. Emite `select` con el idioma y `close` al cerrar. `closing` activa la animación de salida.',
            },
            story: { height: '600px' },
        },
    },
    argTypes: {
        langs: { control: 'object', description: '`{ id, code, label }[]`' },
        closing: { control: 'boolean' },
        select: { action: 'select', table: { category: 'Outputs' } },
        close: { action: 'close', table: { category: 'Outputs' } },
    },
    args: { select: fn(), close: fn() },
} as Meta<LangModalComponent>;

type Story = StoryObj<LangModalComponent>;

export const Default: Story = {
    args: { langs: langItems, closing: false },
};

export const Closing: Story = {
    args: { ...Default.args, closing: true },
};

export const SelectLanguage: Story = {
    args: { ...Default.args },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByText('English'));
        await expect(args.select).toHaveBeenCalledWith(langItems[2]);
        await userEvent.click(canvas.getByRole('button', { name: /close/i }));
        await expect(args.close).toHaveBeenCalled();
    },
};
