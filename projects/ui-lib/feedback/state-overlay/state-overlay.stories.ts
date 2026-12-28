import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { StateOverlayComponent } from './state-overlay.component';

const table = `
    <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem">
        <thead><tr style="text-align: left; border-bottom: 2px solid var(--text-primary)"><th style="padding: 0.6rem 0">Equipo</th><th>PJ</th><th>Pts</th></tr></thead>
        <tbody>
            <tr style="border-bottom: 1px solid var(--divider)"><td style="padding: 0.6rem 0">CE Cardassar</td><td>18</td><td>41</td></tr>
            <tr style="border-bottom: 1px solid var(--divider)"><td style="padding: 0.6rem 0">CD Ponent</td><td>18</td><td>38</td></tr>
            <tr style="border-bottom: 1px solid var(--divider)"><td style="padding: 0.6rem 0">UD Llevant</td><td>18</td><td>33</td></tr>
            <tr><td style="padding: 0.6rem 0">CF Tramuntana</td><td>18</td><td>30</td></tr>
        </tbody>
    </table>
`;

export default {
    title: 'Feedback/StateOverlay',
    component: StateOverlayComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full md:col-span-7" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Pone un estado (cargando, error, vacío, guardado) encima del contenido sin quitarlo, así la página no salta. El contenido queda atenuado e `inert`, y el contenedor marca `aria-busy` mientras carga.',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `<lib-state-overlay [state]="state" [message]="message">${table}</lib-state-overlay>`,
    }),
    argTypes: {
        state: { control: 'inline-radio', options: ['idle', 'loading', 'error', 'empty', 'success'] },
    },
} as Meta<StateOverlayComponent>;

type Story = StoryObj<StateOverlayComponent>;

export const Loading: Story = { args: { state: 'loading', message: 'Actualizando clasificación…' } };
export const ErrorState: Story = { name: 'Error', args: { state: 'error' } };
export const Empty: Story = { args: { state: 'empty', message: 'La liga todavía no ha empezado.' } };
export const Success: Story = { args: { state: 'success', message: 'Clasificación actualizada' } };
export const Idle: Story = { args: { state: 'idle' } };
