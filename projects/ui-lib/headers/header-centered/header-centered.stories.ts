import { Meta, StoryObj, argsToTemplate } from '@storybook/angular-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { brandLogos, headerPageFiller, homeLink, internal, navItems, socialItems } from '../../.storybook/mocks';
import { HeaderCenteredComponent } from './header-centered.component';

export default {
    title: 'Headers/HeaderCentered',
    component: HeaderCenteredComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Navegación centrada en una cápsula, con desplegable para los enlaces que tienen `children`. Por debajo de 1024px los enlaces pasan al NavModal.',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `<lib-header-centered ${argsToTemplate(args)}></lib-header-centered>${headerPageFiller}`,
    }),
    argTypes: {
        navItems: { control: 'object', description: 'Un enlace con `children` se convierte en desplegable.' },
        secondaryAction: { control: 'object' },
        cta: { control: 'object' },
        logoText: { control: 'text' },
    },
} as Meta<HeaderCenteredComponent>;

type Story = StoryObj<HeaderCenteredComponent>;

const items = [
    {
        label: 'Proyectos',
        children: [
            internal('Arima Hotel', '/es/projects/arima'),
            internal('Puro Group', '/es/projects/puro-group'),
            internal('CE Cardassar', '/es/projects/cardassar'),
        ],
    },
    ...navItems.slice(2),
    internal('Blog', '/es/blog'),
];

export const Default: Story = {
    args: {
        logo: brandLogos.light,
        logoDark: brandLogos.dark,
        logoText: 'Lluc Llull',
        homeLink,
        navItems: items,
        secondaryAction: internal('Área privada', '/es/login'),
        cta: internal('Contacto', '/es/contact'),
        socialItems,
    },
};

export const WithoutDropdown: Story = {
    args: {
        ...Default.args,
        navItems,
    },
};

export const OnlyCta: Story = {
    args: {
        ...Default.args,
        secondaryAction: undefined,
    },
};

/** Abre el desplegable con un clic real. */
export const DropdownOpen: Story = {
    args: Default.args,
    play: async ({ canvasElement }) => {
        // el desplegable solo existe en escritorio: por debajo de md se usa el menú modal
        if (window.innerWidth < 1024) return;
        const canvas = within(canvasElement);
        const trigger = canvas.getByRole('button', { name: /Proyectos/ });
        await userEvent.click(trigger);
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        await waitFor(() => expect(canvas.getByRole('link', { name: 'Arima Hotel' })).toBeVisible());
    },
};

export const Mobile: Story = {
    args: Default.args,
    globals: { viewport: { value: 'mobile', isRotated: false } },
};
