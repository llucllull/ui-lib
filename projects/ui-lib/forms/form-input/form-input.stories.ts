import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Meta, StoryObj, moduleMetadata } from '@storybook/angular-vite';
import { FormFieldComponent } from '../form-field/form-field.component';
import { FormInputComponent } from './form-input.component';

export default {
    title: 'Forms/FormInput',
    component: FormInputComponent,
    tags: ['autodocs'],
    decorators: [
        moduleMetadata({ imports: [ReactiveFormsModule, FormFieldComponent] }),
    ],
    parameters: {
        docs: {
            description: {
                component:
                    'Input de texto que implementa `ControlValueAccessor`: funciona con `formControlName`, `[formControl]` o `ngModel`.',
            },
        },
    },
    argTypes: {
        id: { control: 'text' },
        type: { control: 'select', options: ['text', 'email', 'tel', 'url', 'search', 'password'] },
        placeholder: { control: 'text' },
        autocomplete: { control: 'text' },
        maxLength: { control: 'number' },
        required: { control: 'boolean' },
        invalid: { control: 'boolean', description: 'Añade `aria-invalid` y el estilo de error.' },
        describedBy: { control: 'text' },
    },
    render: (args) => ({
        props: { ...args, control: new FormControl('') },
        template: `
            <div class="col-span-full md:col-span-6" style="padding-block: 4rem">
                <lib-form-field [controlId]="id" label="Campo" [required]="required">
                    <lib-form-input
                        [formControl]="control"
                        [id]="id"
                        [type]="type"
                        [placeholder]="placeholder"
                        [autocomplete]="autocomplete"
                        [maxLength]="maxLength"
                        [required]="required"
                        [invalid]="invalid"
                        [describedBy]="describedBy"
                    />
                </lib-form-field>
            </div>
        `,
    }),
} as Meta<FormInputComponent>;

type Story = StoryObj<FormInputComponent>;

export const Default: Story = {
    args: { id: 'input-name', type: 'text', placeholder: 'Tu nombre', autocomplete: 'given-name', required: false, invalid: false },
};

export const Email: Story = {
    args: { ...Default.args, id: 'input-email', type: 'email', placeholder: 'nombre@ejemplo.com', autocomplete: 'email', required: true },
};

export const Invalid: Story = {
    args: { ...Email.args, invalid: true },
};

export const Disabled: Story = {
    args: { ...Default.args },
    render: (args) => ({
        props: { ...args, control: new FormControl({ value: 'No editable', disabled: true }) },
        template: `
            <div class="col-span-full md:col-span-6" style="padding-block: 4rem">
                <lib-form-field [controlId]="id" label="Campo deshabilitado">
                    <lib-form-input [formControl]="control" [id]="id" />
                </lib-form-field>
            </div>
        `,
    }),
};
