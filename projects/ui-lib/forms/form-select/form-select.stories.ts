import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Meta, StoryObj, moduleMetadata } from '@storybook/angular-vite';
import { selectOptions } from '../../.storybook/mocks';
import { FormFieldComponent } from '../form-field/form-field.component';
import { FormSelectComponent } from './form-select.component';

export default {
    title: 'Forms/FormSelect',
    component: FormSelectComponent,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ReactiveFormsModule, FormFieldComponent] })],
    argTypes: {
        id: { control: 'text' },
        options: { control: 'object', description: '`{ label, value, disabled? }[]`' },
        placeholder: { control: 'text', description: 'Opción vacía y deshabilitada al principio.' },
        required: { control: 'boolean' },
        invalid: { control: 'boolean' },
        describedBy: { control: 'text' },
    },
    render: (args) => ({
        props: { ...args, control: new FormControl('') },
        template: `
            <div class="col-span-full md:col-span-6" style="padding-block: 4rem">
                <lib-form-field [controlId]="id" label="Tipo de proyecto" [required]="required">
                    <lib-form-select
                        [formControl]="control"
                        [id]="id"
                        [options]="options"
                        [placeholder]="placeholder"
                        [required]="required"
                        [invalid]="invalid"
                        [describedBy]="describedBy"
                    />
                </lib-form-field>
            </div>
        `,
    }),
} as Meta<FormSelectComponent>;

type Story = StoryObj<FormSelectComponent>;

export const Default: Story = {
    args: { id: 'select-type', options: selectOptions, placeholder: 'Elige una opción', required: true, invalid: false },
};

export const WithoutPlaceholder: Story = {
    args: { ...Default.args, placeholder: '' },
};

export const Invalid: Story = {
    args: { ...Default.args, invalid: true },
};
