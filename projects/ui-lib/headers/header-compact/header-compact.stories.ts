import { Meta, StoryObj, argsToTemplate } from '@storybook/angular-vite';
import { expect, userEvent, within } from 'storybook/test';
import { brandLogos, headerPageFiller, homeLink, internal, navItems, socialItems } from '../../.storybook/mocks';
import { HeaderCompactComponent } from './header-compact.component';

export default {
    title: 'Headers/HeaderCompact',
    component: HeaderCompactComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Barra flotante en segmentos: menú, marca con badge y enlaces, acción secundaria y CTA. Es oscura en los dos temas para leerse sobre imágenes y fondos de color.',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `<lib-header-compact ${argsToTemplate(args)}></lib-header-compact>${headerPageFiller}`,
    }),
    argTypes: {
        badge: { control: 'text' },
        logoText: { control: 'text' },
        secondaryAction: { control: 'object' },
        cta: { control: 'object' },
    },
} as Meta<HeaderCompactComponent>;

type Story = StoryObj<HeaderCompactComponent>;

export const Default: Story = {
    args: {
        logoText: 'Cardassar',
        badge: '2026',
        homeLink,
        navItems: [internal('Club', '/es/club'), internal('Plantilla', '/es/squad'), internal('Noticias', '/es/news'), internal('FAQ', '/es/faq')],
        secondaryAction: internal('Calendario', '/es/fixtures', 'info'),
        cta: internal('Entradas', '/es/tickets', 'ticket'),
        socialItems,
    },
};

export const WithLogo: Story = {
    args: {
        ...Default.args,
        logo: brandLogos.dark,
        logoText: undefined,
    },
};

export const WithoutSecondary: Story = {
    args: {
        ...Default.args,
        navItems,
        secondaryAction: undefined,
    },
};

/** El menú abre el NavModal en cualquier tamaño. */
export const MenuOpen: Story = {
    args: Default.args,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open nav' }));
        await expect(canvas.getByRole('button', { name: 'Close menu' })).toBeTruthy();
    },
};

export const Mobile: Story = {
    args: Default.args,
    globals: { viewport: { value: 'mobile', isRotated: false } },
};
