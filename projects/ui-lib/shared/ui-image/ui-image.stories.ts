import { Meta, StoryObj, applicationConfig } from '@storybook/angular-vite';
import { CLOUDINARY_CLOUD_NAME } from '@lluc_llull/ui-lib/mapper';
import { UiImageComponent } from './ui-image.component';

export default {
    title: 'Shared/UiImage',
    component: UiImageComponent,
    tags: ['autodocs'],
    decorators: [
        applicationConfig({ providers: [{ provide: CLOUDINARY_CLOUD_NAME, useValue: 'dmbw78o1u' }] }),
    ],
    parameters: {
        docs: {
            description: {
                component:
                    'Imagen servida desde Cloudinary a partir de un `publicId`: formato y calidad automáticos, ancho máximo 1920 px y `srcset` responsive. Con `eager` se pinta un `<img>` con prioridad alta (para el LCP); sin él usa lazy-load. El cloud name se da por `@Input()` o con el token `CLOUDINARY_CLOUD_NAME`.',
            },
        },
    },
    argTypes: {
        publicId: { control: 'text' },
        cloudName: { control: 'text', description: 'Sobrescribe el token global.' },
        eager: { control: 'boolean' },
        width: { control: 'number', description: 'Con `height`, fija el `aspect-ratio`.' },
        height: { control: 'number' },
    },
    render: (args) => ({
        props: args,
        template: `
            <div class="col-span-full md:col-span-8" style="padding-block: 4rem">
                <ui-image [publicId]="publicId" [cloudName]="cloudName" [eager]="eager" [width]="width" [height]="height" />
            </div>
        `,
    }),
} as Meta<UiImageComponent>;

type Story = StoryObj<UiImageComponent>;

export const Eager: Story = {
    args: { publicId: 'about01_rup5bu', eager: true, width: 1600, height: 900 },
};

export const LazyResponsive: Story = {
    args: { ...Eager.args, eager: false },
};
