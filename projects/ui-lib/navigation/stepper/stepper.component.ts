import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { StepI, StepperOrientation } from './stepper.interface';

/**
 * Pasos de un proceso. Los anteriores al actual salen completados; con
 * `clickable` se puede volver a ellos (emite `stepChange`). El paso actual lleva
 * `aria-current="step"`.
 */
@Component({
    selector: 'lib-stepper',
    imports: [NgTemplateOutlet, UiIconComponent],
    template: `
        <ol class="stepper" [attr.data-orientation]="orientation" [attr.aria-label]="label">
            @for (step of steps; track $index; let i = $index; let last = $last) {
                <li class="stepper__step" [class.is-done]="i < current" [class.is-current]="i === current" [attr.aria-current]="i === current ? 'step' : null">
                    @if (clickable && i < current) {
                        <button type="button" class="stepper__trigger" (click)="stepChange.emit(i)">
                            <ng-container *ngTemplateOutlet="marker; context: { $implicit: step, index: i }"></ng-container>
                        </button>
                    } @else {
                        <div class="stepper__trigger">
                            <ng-container *ngTemplateOutlet="marker; context: { $implicit: step, index: i }"></ng-container>
                        </div>
                    }
                    @if (!last) {
                        <span class="stepper__line" aria-hidden="true"></span>
                    }
                </li>
            }
        </ol>

        <ng-template #marker let-step let-index="index">
            <span class="stepper__marker" aria-hidden="true">
                @if (index < current) {
                    <ui-icon name="check" [size]="16" color="currentColor"></ui-icon>
                } @else {
                    {{ index + 1 }}
                }
            </span>
            <span class="stepper__text">
                <span class="stepper__label">
                    {{ step.label }}
                    @if (index < current) {
                        <span class="stepper__sr">({{ doneLabel }})</span>
                    }
                </span>
                @if (step.description) {
                    <span class="stepper__description">{{ step.description }}</span>
                }
            </span>
        </ng-template>
    `,
    styleUrl: './stepper.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepperComponent {
    @Input({ required: true }) steps: StepI[] = [];
    /** Paso actual, empezando en 0. */
    @Input() current = 0;
    @Input() orientation: StepperOrientation = 'horizontal';
    /** Permite volver a los pasos completados. */
    @Input() clickable = false;
    @Input() label = 'Progreso';
    @Input() doneLabel = 'completado';
    @Output() stepChange = new EventEmitter<number>();
}
