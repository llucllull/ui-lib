import { Component, signal } from '@angular/core';
import { Meta, StoryObj, componentWrapperDecorator } from '@storybook/angular-vite';
import { LoaderComponent } from './loader.component';

@Component({
    selector: 'loader-fullscreen-demo',
    imports: [LoaderComponent],
    template: `
        <div style="padding-block: 3rem">
            <button class="btn btn-primary" (click)="start()">Ver carga a pantalla completa</button>
        </div>
        @if (active()) {
            <lib-loader variant="counter" label="Cargando portfolio" [fullscreen]="true" [loading]="loading()" (done)="active.set(false)"></lib-loader>
        }
    `,
})
class LoaderFullscreenDemoComponent {
    readonly active = signal(false);
    readonly loading = signal(true);

    start(): void {
        this.loading.set(true);
        this.active.set(true);
        setTimeout(() => this.loading.set(false), 2600);
    }
}

export default {
    title: 'Feedback/Loader',
    component: LoaderComponent,
    tags: ['autodocs'],
    decorators: [componentWrapperDecorator((story) => `<div class="col-span-full" style="padding-block: 3rem">${story}</div>`)],
    parameters: {
        docs: {
            description: {
                component:
                    'Cuatro estilos. `squares`, `dots` y `bar` son indeterminados y anuncian `label` con `role="status"`. `counter` es un porcentaje enorme pensado para la carga inicial: sin `progress` avanza solo hasta ~92 %, y cuando `loading` pasa a false llega a 100, sube como una cortina y emite `done`. Con movimiento reducido no anima.',
            },
        },
    },
    argTypes: {
        variant: { control: 'inline-radio', options: ['squares', 'dots', 'bar', 'counter'] },
        size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
        progress: { control: { type: 'range', min: 0, max: 100 } },
    },
} as Meta<LoaderComponent>;

type Story = StoryObj<LoaderComponent>;

export const Squares: Story = {
    args: { variant: 'squares', size: 'lg', label: 'Cargando resultados' },
};

export const Dots: Story = {
    args: { variant: 'dots', size: 'md', label: 'Enviando' },
};

export const Bar: Story = {
    args: { variant: 'bar', label: 'Cargando página' },
};

export const Counter: Story = {
    args: { variant: 'counter', label: 'Cargando portfolio', loading: true },
};

export const CounterWithProgress: Story = {
    args: { variant: 'counter', label: 'Subiendo vídeo', progress: 64, loading: true },
};

export const Fullscreen: Story = {
    render: () => ({
        moduleMetadata: { imports: [LoaderFullscreenDemoComponent] },
        template: `<loader-fullscreen-demo></loader-fullscreen-demo>`,
    }),
};
