import { Meta, StoryObj, moduleMetadata } from '@storybook/angular-vite';
import { FormInputComponent } from '../form-input/form-input.component';
import { FormFieldComponent } from './form-field.component';

export default {
    title: 'Forms/FormField',
    component: FormFieldComponent,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [FormInputComponent] })],
    parameters: {
        docs: {
            description: {
                component:
                    'Envoltorio de un control: pinta la etiqueta, el asterisco de obligatorio, una ayuda y el error (con `role="alert"`). El control va proyectado con `<ng-content>`.',
            },
        },
    },
    argTypes: {
        controlId: { control: 'text', description: 'Id del control proyectado (enlaza el `<label for>`).' },
        label: { control: 'text' },
        required: { control: 'boolean' },
        hint: { control: 'text', description: 'Se oculta cuando hay error.' },
        error: { control: 'text' },
    },
    render: (args) => ({
        props: args,
        template: `
            <div class="col-span-full md:col-span-6" style="padding-block: 4rem">
                <lib-form-field [controlId]="controlId" [label]="label" [required]="required" [hint]="hint" [error]="error">
                    <lib-form-input
                        [id]="controlId"
                        placeholder="Tu nombre"
                        [invalid]="!!error"
                        [describedBy]="error ? controlId + '-error' : hint ? controlId + '-hint' : ''"
                    />
                </lib-form-field>
            </div>
        `,
    }),
} as Meta<FormFieldComponent>;

type Story = StoryObj<FormFieldComponent>;

export const Default: Story = {
    args: { controlId: 'field-name', label: 'Nombre', required: false, hint: '', error: '' },
};

export const Required: Story = {
    args: { ...Default.args, required: true },
};

export const WithHint: Story = {
    args: { ...Default.args, hint: 'Solo lo usaré para dirigirme a ti.' },
};

export const WithError: Story = {
    args: { ...Default.args, required: true, error: 'Este campo es obligatorio.' },
};
