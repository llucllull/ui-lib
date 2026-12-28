import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Input,
    OnChanges,
    OnDestroy,
    Output,
    SimpleChanges,
} from '@angular/core';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';

/**
 * Un único mensaje abajo y centrado con una acción opcional, típico de
 * "Elemento eliminado · Deshacer". El padre controla `open`; el componente avisa
 * con `closed` cuando se acaba el tiempo o lo cierran.
 */
@Component({
    selector: 'lib-snackbar',
    imports: [UiIconComponent],
    template: `
        <div class="snackbar-region" aria-live="polite">
            @if (open) {
                <div class="snackbar" (mouseenter)="pause()" (mouseleave)="resume()" (focusin)="pause()" (focusout)="resume()">
                    <p class="snackbar__text">{{ text }}</p>
                    @if (actionLabel) {
                        <button type="button" class="snackbar__action" (click)="onAction()">{{ actionLabel }}</button>
                    }
                    <button type="button" class="snackbar__close" [attr.aria-label]="closeLabel" (click)="close()">
                        <ui-icon name="x" [size]="16" color="currentColor"></ui-icon>
                    </button>
                </div>
            }
        </div>
    `,
    styleUrl: './snackbar.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SnackbarComponent implements OnChanges, OnDestroy {
    @Input() open = false;
    @Input() text = '';
    @Input() actionLabel?: string;
    /** Milisegundos visible. 0 = hasta que lo cierren. */
    @Input() duration = 6000;
    @Input() closeLabel = 'Cerrar';
    @Output() action = new EventEmitter<void>();
    @Output() closed = new EventEmitter<void>();

    private timer: ReturnType<typeof setTimeout> | null = null;
    private remaining = 0;
    private startedAt = 0;

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['open'] || (this.open && changes['text'])) {
            this.stop();
            if (this.open && this.duration > 0) this.start(this.duration);
        }
    }

    ngOnDestroy(): void {
        this.stop();
    }

    onAction(): void {
        this.action.emit();
        this.close();
    }

    close(): void {
        this.stop();
        this.closed.emit();
    }

    pause(): void {
        if (!this.timer) return;
        this.remaining -= Date.now() - this.startedAt;
        this.stop();
    }

    resume(): void {
        if (this.timer || !this.open || this.duration <= 0) return;
        this.start(Math.max(this.remaining, 1500));
    }

    private start(ms: number): void {
        this.remaining = ms;
        this.startedAt = Date.now();
        this.timer = setTimeout(() => this.close(), ms);
    }

    private stop(): void {
        if (this.timer) clearTimeout(this.timer);
        this.timer = null;
    }
}
