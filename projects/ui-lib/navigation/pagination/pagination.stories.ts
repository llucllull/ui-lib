import { Component, Input, signal } from '@angular/core';
import { Meta, StoryObj } from '@storybook/angular-vite';
import { expect, userEvent, within } from 'storybook/test';
import { PaginationComponent } from './pagination.component';

@Component({
    selector: 'pagination-demo',
    imports: [PaginationComponent],
    template: `
        <p style="margin: 0 0 1.5rem; text-align: center">Mostrando la página {{ page() }} de {{ totalPages }}</p>
        <lib-pagination [page]="page()" [totalPages]="totalPages" [siblings]="siblings" (pageChange)="page.set($event)"></lib-pagination>
    `,
})
class PaginationDemoComponent {
    @Input() totalPages = 12;
    @Input() siblings = 1;
    @Input() set start(value: number) {
        this.page.set(value);
    }
    readonly page = signal(1);
}

export default {
    title: 'Navigation/Pagination',
    component: PaginationComponent,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Paginación con botones: primera y última siempre visibles, la actual con `siblings` vecinas y puntos suspensivos en los saltos. La barra mantiene el mismo número de casillas para no moverse al cambiar de página. Emite `pageChange`; la lógica está en la función exportada `paginationRange`.',
            },
        },
    },
    render: (args) => ({
        props: args,
        moduleMetadata: { imports: [PaginationDemoComponent] },
        template: `<pagination-demo class="col-span-full" style="padding-block: 3rem" [totalPages]="totalPages" [siblings]="siblings" [start]="page"></pagination-demo>`,
    }),
} as Meta<PaginationComponent>;

type Story = StoryObj<PaginationComponent>;

export const Default: Story = {
    args: { page: 1, totalPages: 12, siblings: 1 },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Página 3' }));
        await expect(canvas.getByRole('button', { name: 'Página 3' })).toHaveAttribute('aria-current', 'page');
        await userEvent.click(canvas.getByRole('button', { name: /Siguiente/ }));
        await expect(canvas.getByText('Mostrando la página 4 de 12')).toBeVisible();
    },
};

export const Middle: Story = {
    args: { page: 24, totalPages: 48, siblings: 1 },
};

export const FewPages: Story = {
    args: { page: 2, totalPages: 4, siblings: 1 },
};
