import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Barra de progreso con `role="progressbar"`. Sin `value` es indeterminada.
 * Con `segments` se pinta en bloques, útil para pasos o cuotas.
 */
@Component({
    selector: 'lib-progress-bar',
    template: `
        <div class="progress">
            <div class="progress__head">
                <span class="progress__label" [id]="labelId">{{ label }}</span>
                @if (showValue && !indeterminate) {
                    <span class="progress__value" aria-hidden="true">{{ percent }}%</span>
                }
            </div>
            <div
                class="progress__track"
                role="progressbar"
                [attr.aria-labelledby]="labelId"
                [attr.aria-valuemin]="0"
                [attr.aria-valuemax]="max"
                [attr.aria-valuenow]="indeterminate ? null : clamped"
                [attr.aria-valuetext]="indeterminate ? null : percent + '%'"
                [class.is-indeterminate]="indeterminate"
                [class.is-segmented]="!!segments"
            >
                @if (segments) {
                    @for (segment of segmentList; track $index) {
                        <span class="progress__segment" [class.is-filled]="segment"></span>
                    }
                } @else {
                    <span class="progress__fill" [style.width.%]="indeterminate ? null : percent"></span>
                }
            </div>
        </div>
    `,
    styleUrl: './progress-bar.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressBarComponent {
    private static nextId = 0;

    @Input() value: number | null | undefined = null;
    @Input() max = 100;
    @Input({ required: true }) label!: string;
    @Input() showValue = true;
    /** Número de bloques. 0 = barra continua. */
    @Input() segments = 0;

    readonly labelId = `lib-progress-${ProgressBarComponent.nextId++}`;

    get indeterminate(): boolean {
        return this.value === null || this.value === undefined || Number.isNaN(this.value);
    }

    get clamped(): number {
        return Math.min(this.max, Math.max(0, this.value ?? 0));
    }

    get percent(): number {
        return this.max > 0 ? Math.round((this.clamped / this.max) * 100) : 0;
    }

    get segmentList(): boolean[] {
        const filled = Math.round((this.percent / 100) * this.segments);
        return Array.from({ length: this.segments }, (_, i) => i < filled);
    }
}
