import { Meta, StoryObj, argsToTemplate } from '@storybook/angular-vite';
import { brandLogos, headerPageFiller, homeLink, internal, navItems, socialItems } from '../../.storybook/mocks';
import { HeaderMinimalComponent } from './header-minimal.component';

export default {
    title: 'Headers/HeaderMinimal',
    component: HeaderMinimalComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Marca a la izquierda y enlaces a la derecha, sin botones. Al hacer scroll aparece un fondo y una línea inferior. En móvil, un botón de texto abre el NavModal.',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `<lib-header-minimal ${argsToTemplate(args)}></lib-header-minimal>${headerPageFiller}`,
    }),
    argTypes: {
        menuLabel: { control: 'text' },
        logoText: { control: 'text' },
    },
} as Meta<HeaderMinimalComponent>;

type Story = StoryObj<HeaderMinimalComponent>;

export const Default: Story = {
    args: {
        logoText: 'Lluc Llull',
        homeLink,
        navItems: [...navItems.slice(1), internal('Blog', '/es/blog')],
        socialItems,
    },
};

export const WithLogo: Story = {
    args: {
        ...Default.args,
        logo: brandLogos.light,
        logoDark: brandLogos.dark,
    },
};

export const Mobile: Story = {
    args: Default.args,
    globals: { viewport: { value: 'mobile', isRotated: false } },
};
