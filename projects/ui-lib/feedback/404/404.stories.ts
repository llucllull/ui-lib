import { Meta, StoryObj } from '@storybook/angular-vite';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { NotFoundComponent } from './404.component';

export default {
    title: 'Feedback/404',
    component: NotFoundComponent,
    tags: ['autodocs'],
    argTypes: {
        title: { control: 'text' },
        subtitle: { control: 'text' },
        highlight: { control: 'text' },
        button: { control: 'object' },
        highlightColor: { control: 'color' },
        highlightThickness: { control: 'number' },
    },
} as Meta<NotFoundComponent>;

type Story = StoryObj<NotFoundComponent>;

export const Default: Story = {
    args: {
        title: 'Página no encontrada',
        subtitle: 'La página que buscas no existe o ha cambiado de sitio.',
        highlight: '404',
        button: { label: 'Volver al inicio', url: '/', linkType: LinkType.Internal, icon: 'arrow-left' },
    },
};

export const WithoutIcon: Story = {
    args: {
        ...Default.args,
        button: { label: 'Volver al inicio', url: '/', linkType: LinkType.Internal },
    },
};

export const WithoutButton: Story = {
    args: { ...Default.args, button: undefined },
};
