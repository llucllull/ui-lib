import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Meta, StoryObj, moduleMetadata } from '@storybook/angular-vite';
import { expect, userEvent, within } from 'storybook/test';
import { FormToggleComponent } from './form-toggle.component';

export default {
    title: 'Forms/FormToggle',
    component: FormToggleComponent,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ReactiveFormsModule] })],
    parameters: {
        docs: {
            description: {
                component:
                    'Interruptor accesible (`<input type="checkbox" role="switch">`). El texto de la etiqueta se proyecta como contenido.',
            },
        },
    },
    argTypes: {
        id: { control: 'text' },
        describedBy: { control: 'text' },
    },
    render: (args) => ({
        props: { ...args, control: new FormControl(false) },
        template: `
            <div class="col-span-full" style="padding-block: 4rem">
                <lib-form-toggle [formControl]="control" [id]="id" [describedBy]="describedBy">
                    Acepto la política de privacidad
                </lib-form-toggle>
            </div>
        `,
    }),
} as Meta<FormToggleComponent>;

type Story = StoryObj<FormToggleComponent>;

export const Default: Story = {
    args: { id: 'toggle-privacy' },
};

export const Checked: Story = {
    args: { ...Default.args },
    render: (args) => ({
        props: { ...args, control: new FormControl(true) },
        template: `
            <div class="col-span-full" style="padding-block: 4rem">
                <lib-form-toggle [formControl]="control" [id]="id">Modo oscuro</lib-form-toggle>
            </div>
        `,
    }),
};

export const Disabled: Story = {
    args: { ...Default.args },
    render: (args) => ({
        props: { ...args, control: new FormControl({ value: false, disabled: true }) },
        template: `
            <div class="col-span-full" style="padding-block: 4rem">
                <lib-form-toggle [formControl]="control" [id]="id">Opción no disponible</lib-form-toggle>
            </div>
        `,
    }),
};

export const ToggleInteraction: Story = {
    args: { ...Default.args },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const toggle = canvas.getByRole('switch');
        await expect(toggle).not.toBeChecked();
        await userEvent.click(toggle);
        await expect(toggle).toBeChecked();
    },
};
