import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { PaginationItem, PaginationLabelsI } from './pagination.interface';

/**
 * Páginas que se muestran: siempre la primera y la última, la actual con
 * `siblings` vecinas a cada lado y puntos suspensivos donde hay un salto.
 * La longitud es fija mientras haya suficientes páginas, así la barra no baila.
 */
export function paginationRange(current: number, total: number, siblings = 1): PaginationItem[] {
    const count = Math.max(0, Math.floor(total));
    if (count === 0) return [];
    const page = Math.min(Math.max(1, Math.floor(current)), count);
    const slots = siblings * 2 + 5; // primera, última, actual, vecinas y dos huecos
    if (count <= slots) return Array.from({ length: count }, (_, i) => i + 1);

    const left = Math.max(page - siblings, 1);
    const right = Math.min(page + siblings, count);
    const showLeftGap = left > 3;
    const showRightGap = right < count - 2;
    const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

    if (!showLeftGap) return [...range(1, 3 + siblings * 2), 'ellipsis', count];
    if (!showRightGap) return [1, 'ellipsis', ...range(count - (2 + siblings * 2), count)];
    return [1, 'ellipsis', ...range(left, right), 'ellipsis', count];
}

const DEFAULT_LABELS: PaginationLabelsI = {
    nav: 'Paginación',
    previous: 'Anterior',
    next: 'Siguiente',
    page: 'Página',
};

/** Paginación con botones. Emite `pageChange` con la página nueva (empieza en 1). */
@Component({
    selector: 'lib-pagination',
    imports: [UiIconComponent],
    templateUrl: './pagination.component.html',
    styleUrl: './pagination.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent {
    @Input() page = 1;
    @Input({ required: true }) totalPages!: number;
    /** Páginas visibles a cada lado de la actual. */
    @Input() siblings = 1;
    @Input() labels: Partial<PaginationLabelsI> = {};
    @Output() pageChange = new EventEmitter<number>();

    get items(): PaginationItem[] {
        return paginationRange(this.page, this.totalPages, this.siblings);
    }

    get text(): PaginationLabelsI {
        return { ...DEFAULT_LABELS, ...this.labels };
    }

    go(page: number): void {
        const next = Math.min(Math.max(1, page), this.totalPages);
        if (next !== this.page) this.pageChange.emit(next);
    }
}
