import { Meta, StoryObj, moduleMetadata } from '@storybook/angular-vite';
import { expect, userEvent, within } from 'storybook/test';
import { TabComponent, TabsComponent } from './tabs.component';

export default {
    title: 'Navigation/Tabs',
    component: TabsComponent,
    tags: ['autodocs'],
    decorators: [moduleMetadata({ imports: [TabComponent] })],
    parameters: {
        docs: {
            description: {
                component:
                    'Pestañas accesibles: flechas, Inicio y Fin para moverse; solo la activa entra en el orden de tabulación. Cada `lib-tab` pinta su contenido solo cuando está activa. Variantes `underline` (indicador que se desliza) y `boxed`.\n\n```html\n<lib-tabs label="Temporada">\n  <lib-tab label="Resultados">…</lib-tab>\n  <lib-tab label="Plantilla">…</lib-tab>\n</lib-tabs>\n```',
            },
        },
    },
    render: (args) => ({
        props: args,
        template: `
            <div class="col-span-full md:col-span-8" style="padding-block: 3rem">
                <lib-tabs [variant]="variant" [selectedIndex]="selectedIndex" label="Temporada 2026/27">
                    <lib-tab label="Resultados"><p style="margin: 0">Última jornada: CE Cardassar 2 – 1 CD Ponent.</p></lib-tab>
                    <lib-tab label="Clasificación"><p style="margin: 0">Primeros con 41 puntos tras 18 jornadas.</p></lib-tab>
                    <lib-tab label="Calendario"><p style="margin: 0">Próximo partido: domingo a las 17:00 en casa.</p></lib-tab>
                    <lib-tab label="Plantilla" [disabled]="true"><p style="margin: 0">Disponible en julio.</p></lib-tab>
                </lib-tabs>
            </div>
        `,
    }),
    argTypes: {
        variant: { control: 'inline-radio', options: ['underline', 'boxed'] },
    },
} as Meta<TabsComponent>;

type Story = StoryObj<TabsComponent>;

export const Underline: Story = {
    args: { variant: 'underline', selectedIndex: 0 },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const first = canvas.getByRole('tab', { name: 'Resultados' });
        await userEvent.click(first);
        await userEvent.keyboard('{ArrowRight}');
        await expect(canvas.getByRole('tab', { name: 'Clasificación' })).toHaveAttribute('aria-selected', 'true');
        await expect(canvas.getByRole('tabpanel')).toHaveTextContent('41 puntos');
    },
};

export const Boxed: Story = {
    args: { variant: 'boxed', selectedIndex: 1 },
};
