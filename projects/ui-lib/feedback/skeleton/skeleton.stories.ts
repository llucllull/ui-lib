import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { SkeletonComponent } from './skeleton.component';

export default {
    title: 'Feedback/Skeleton',
    component: SkeletonComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full md:col-span-6" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Huecos con la forma del contenido que está cargando. Son decorativos (`aria-hidden`): marca el contenedor con `aria-busy="true"` mientras tanto. Con movimiento reducido no brillan.',
            },
        },
    },
    argTypes: {
        variant: { control: 'inline-radio', options: ['text', 'rect', 'circle', 'card'] },
    },
} as Meta<SkeletonComponent>;

type Story = StoryObj<SkeletonComponent>;

export const Text: Story = {
    args: { variant: 'text', lines: 4 },
};

export const Rect: Story = {
    args: { variant: 'rect', height: '12rem' },
};

export const Card: Story = {
    args: { variant: 'card' },
};

export const CardGrid: Story = {
    decorators: [componentWrapperDecorator((story) => story)],
    render: () => ({
        template: `
            <div class="col-span-full" aria-busy="true" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr)); gap: 1.5rem; padding-block: 3rem">
                <lib-skeleton variant="card"></lib-skeleton>
                <lib-skeleton variant="card"></lib-skeleton>
                <lib-skeleton variant="card"></lib-skeleton>
            </div>
        `,
    }),
};

export const Profile: Story = {
    render: () => ({
        template: `
            <div aria-busy="true" style="display: flex; gap: 1rem; align-items: center">
                <lib-skeleton variant="circle" width="3.5rem"></lib-skeleton>
                <lib-skeleton variant="text" [lines]="2" style="flex: 1"></lib-skeleton>
            </div>
        `,
    }),
};
