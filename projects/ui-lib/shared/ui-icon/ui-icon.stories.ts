import { Meta, StoryObj } from '@storybook/angular-vite';
import { UiIconComponent } from './ui-icon.component';

const ICONS = [
    'arrow-left',
    'arrow-right',
    'arrow-up',
    'arrow-up-right',
    'arrow-down-right',
    'move-right',
    'home',
    'mail',
    'linkedin',
    'github',
    'sun',
    'moon',
    'menu',
    'x',
    'chevron-down',
    'chevron-left',
    'chevron-right',
    'play',
    'ticket',
    'info',
    'check',
    'circle-check',
    'circle-alert',
    'triangle-alert',
    'search',
    'refresh-cw',
    'inbox',
    'plus',
    'minus',
    'external-link',
];

export default {
    title: 'Shared/UiIcon',
    component: UiIconComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Iconos de [Lucide](https://lucide.dev) más iconos de marca de Simple Icons (`github`). Solo se registran los iconos que usa la librería, para no inflar el bundle.',
            },
        },
    },
    argTypes: {
        name: { control: 'select', options: ICONS },
        size: { control: { type: 'range', min: 12, max: 96, step: 2 } },
        color: { control: 'color' },
    },
    render: (args) => ({
        props: args,
        template: `
            <div class="col-span-full" style="padding-block: 4rem; color: var(--text-primary)">
                <ui-icon [name]="name" [size]="size" [color]="color" />
            </div>
        `,
    }),
} as Meta<UiIconComponent>;

type Story = StoryObj<UiIconComponent>;

export const Default: Story = {
    args: { name: 'arrow-up-right', size: 32, color: 'currentColor' },
};

export const Brand: Story = {
    args: { name: 'github', size: 32, color: 'currentColor' },
};

export const AllIcons: Story = {
    args: { size: 28, color: 'currentColor' },
    parameters: { controls: { exclude: ['name'] } },
    render: (args) => ({
        props: { ...args, icons: ICONS },
        template: `
            <div class="col-span-full" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 2rem; padding-block: 4rem; color: var(--text-primary)">
                @for (icon of icons; track icon) {
                    <div style="display: flex; flex-direction: column; align-items: center; gap: .75rem">
                        <ui-icon [name]="icon" [size]="size" [color]="color" />
                        <code style="font-size: .75rem">{{ icon }}</code>
                    </div>
                }
            </div>
        `,
    }),
};
