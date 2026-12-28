import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Meta, StoryObj, moduleMetadata } from '@storybook/angular-vite';
import { FormFieldComponent } from '../form-field/form-field.component';
import { FormTextareaComponent } from './form-textarea.component';

export default {
    title: 'Forms/FormTextarea',
    component: FormTextareaComponent,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [ReactiveFormsModule, FormFieldComponent] })],
    argTypes: {
        id: { control: 'text' },
        placeholder: { control: 'text' },
        rows: { control: { type: 'number', min: 2, max: 20 } },
        maxLength: { control: 'number' },
        showCounter: { control: 'boolean', description: 'Solo se ve si también hay `maxLength`.' },
        required: { control: 'boolean' },
        invalid: { control: 'boolean' },
        describedBy: { control: 'text' },
    },
    render: (args) => ({
        props: { ...args, control: new FormControl('') },
        template: `
            <div class="col-span-full md:col-span-8" style="padding-block: 4rem">
                <lib-form-field [controlId]="id" label="Mensaje" [required]="required">
                    <lib-form-textarea
                        [formControl]="control"
                        [id]="id"
                        [placeholder]="placeholder"
                        [rows]="rows"
                        [maxLength]="maxLength"
                        [showCounter]="showCounter"
                        [required]="required"
                        [invalid]="invalid"
                        [describedBy]="describedBy"
                    />
                </lib-form-field>
            </div>
        `,
    }),
} as Meta<FormTextareaComponent>;

type Story = StoryObj<FormTextareaComponent>;

export const Default: Story = {
    args: { id: 'textarea-message', placeholder: '¿En qué puedo ayudarte?', rows: 6, required: true, invalid: false, showCounter: false },
};

export const WithCounter: Story = {
    args: { ...Default.args, maxLength: 280, showCounter: true },
};

export const Invalid: Story = {
    args: { ...Default.args, invalid: true },
};
