import { Meta, StoryObj } from '@storybook/angular-vite';
import { ScrollNavComponent } from './scroll-nav.component';

const sections = [
    { id: 'reto', label: 'El reto', text: 'La web anterior del club no se podía actualizar sin llamar a nadie, y los resultados se pasaban a mano cada domingo.' },
    { id: 'solucion', label: 'La solución', text: 'Una web en Astro con los resultados sincronizados de la federación y un área privada para los documentos de la directiva.' },
    { id: 'stack', label: 'Stack', text: 'Astro, Tailwind, Vercel y un JSON en R2 para el contenido editable.' },
    { id: 'resultado', label: 'Resultado', text: 'La directiva sube actas y autorizaciones sin ayuda y la web se actualiza sola después de cada partido.' },
];

export default {
    title: 'Navigation/ScrollNav',
    component: ScrollNavComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Índice de la página que marca la sección que se está leyendo y el porcentaje leído. Fijo a la izquierda en escritorio y como barra horizontal arriba en móvil. Al pulsar un apartado hace scroll hasta él (sin animación si hay movimiento reducido) y le pasa el foco. Usa `offset` para la altura del header fijo. Colócalo en el mismo contenedor que el contenido (por ejemplo, como columna de `main-grid`) para que pueda quedarse fijo.',
            },
        },
    },
    render: (args) => ({
        props: { ...args, sections },
        template: `
            <lib-scroll-nav class="col-span-full md:col-span-3" [items]="items" [title]="title" [offset]="offset"></lib-scroll-nav>
            <article class="col-span-full md:col-span-8 md:col-start-5">
                @for (section of sections; track section.id) {
                    <section [id]="section.id" style="min-height: 85vh; padding-block: 3rem; border-bottom: 1px solid var(--divider)">
                        <h2 class="title" style="margin: 0 0 1rem">{{ section.label }}</h2>
                        <p style="max-width: 60ch; font-size: 1.1rem; line-height: 1.6">{{ section.text }}</p>
                    </section>
                }
            </article>
        `,
    }),
} as Meta<ScrollNavComponent>;

type Story = StoryObj<ScrollNavComponent>;

export const Default: Story = {
    args: {
        title: 'Caso de estudio',
        offset: 24,
        items: sections.map(({ id, label }) => ({ id, label })),
    },
};
