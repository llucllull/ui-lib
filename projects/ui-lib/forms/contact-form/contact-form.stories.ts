import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { contactFormTexts, contactImage } from '../../.storybook/mocks';
import { ContactFormComponent } from './contact-form.component';

export default {
    title: 'Forms/ContactForm',
    component: ContactFormComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Formulario de contacto completo con validación, honeypot anti-spam y aviso de protección de datos. No envía nada por sí mismo: emite `messageSubmitted` y el consumidor llama a `setSubmissionResult(ok)` cuando termina.',
            },
        },
    },
    argTypes: {
        texts: { control: 'object', description: 'Todos los textos (etiquetas, placeholders, errores, RGPD).' },
        privacyUrl: { control: 'text' },
        img: { control: 'object' },
        messageSubmitted: { action: 'messageSubmitted', table: { category: 'Outputs' } },
    },
    args: { messageSubmitted: fn() },
} as Meta<ContactFormComponent>;

type Story = StoryObj<ContactFormComponent>;

export const Default: Story = {
    args: { texts: contactFormTexts, privacyUrl: '/es/privacy', img: null },
};

export const WithImage: Story = {
    args: { ...Default.args, img: contactImage },
};

export const ValidationErrors: Story = {
    args: { ...Default.args },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: /enviar mensaje/i }));
        await expect(canvas.getAllByRole('alert').length).toBeGreaterThan(0);
        await expect(args.messageSubmitted).not.toHaveBeenCalled();
    },
};

export const ValidSubmit: Story = {
    args: { ...Default.args },
    play: async ({ canvasElement, args }) => {
        const canvas = within(canvasElement);
        await userEvent.type(canvas.getByLabelText(/^nombre/i), 'Lluc');
        await userEvent.type(canvas.getByLabelText(/^email/i), 'hola@llucllull.dev');
        await userEvent.type(canvas.getByLabelText(/^mensaje/i), 'Hola, me gustaría hablar de un proyecto.');
        await userEvent.click(canvas.getByRole('button', { name: /enviar mensaje/i }));
        await expect(args.messageSubmitted).toHaveBeenCalledOnce();
        await expect(canvas.getByRole('status')).toHaveTextContent(/enviando/i);
    },
};
