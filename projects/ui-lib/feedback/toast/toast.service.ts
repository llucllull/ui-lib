import { Injectable, signal } from '@angular/core';
import { ToastI, ToastOptionsI } from './toast.interface';

interface ToastTimer {
    handle: ReturnType<typeof setTimeout> | null;
    remaining: number;
    startedAt: number;
}

/** Tiempo de la animación de salida antes de quitar el toast de la lista. */
export const TOAST_EXIT_MS = 220;

/**
 * Cola de toasts. Se usa desde cualquier sitio (`toast.success('Guardado')`) y
 * `lib-toast-container` los pinta. El temporizador se pausa mientras el usuario
 * tiene el ratón o el foco encima.
 */
@Injectable({ providedIn: 'root' })
export class ToastService {
    /** Máximo de toasts a la vez; al pasar, se cierra el más antiguo. */
    max = 4;
    defaultDuration = 5000;

    private readonly list = signal<ToastI[]>([]);
    readonly toasts = this.list.asReadonly();

    private readonly timers = new Map<number, ToastTimer>();
    private nextId = 1;

    show(options: ToastOptionsI): number {
        const toast: ToastI = {
            id: this.nextId++,
            text: options.text,
            title: options.title,
            variant: options.variant ?? 'info',
            // un error no debería desaparecer antes de que se pueda leer
            duration: options.duration ?? (options.variant === 'error' ? 0 : this.defaultDuration),
            action: options.action,
            leaving: false,
        };
        this.list.update((list) => [...list, toast]);
        if (toast.duration > 0) this.start(toast.id, toast.duration);

        const active = this.list().filter((t) => !t.leaving);
        if (active.length > this.max) this.dismiss(active[0].id);
        return toast.id;
    }

    info(text: string, options: Partial<ToastOptionsI> = {}): number {
        return this.show({ ...options, text, variant: 'info' });
    }

    success(text: string, options: Partial<ToastOptionsI> = {}): number {
        return this.show({ ...options, text, variant: 'success' });
    }

    warning(text: string, options: Partial<ToastOptionsI> = {}): number {
        return this.show({ ...options, text, variant: 'warning' });
    }

    error(text: string, options: Partial<ToastOptionsI> = {}): number {
        return this.show({ ...options, text, variant: 'error' });
    }

    dismiss(id: number): void {
        this.clearTimer(id);
        if (!this.list().some((t) => t.id === id && !t.leaving)) return;
        this.list.update((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
        setTimeout(() => this.list.update((list) => list.filter((t) => t.id !== id)), TOAST_EXIT_MS);
    }

    clear(): void {
        this.list().forEach((t) => this.dismiss(t.id));
    }

    pause(id: number): void {
        const timer = this.timers.get(id);
        if (!timer?.handle) return;
        clearTimeout(timer.handle);
        timer.handle = null;
        timer.remaining -= Date.now() - timer.startedAt;
    }

    resume(id: number): void {
        const timer = this.timers.get(id);
        if (!timer || timer.handle) return;
        this.start(id, Math.max(timer.remaining, 1000));
    }

    private start(id: number, ms: number): void {
        this.clearTimer(id);
        this.timers.set(id, { handle: setTimeout(() => this.dismiss(id), ms), remaining: ms, startedAt: Date.now() });
    }

    private clearTimer(id: number): void {
        const timer = this.timers.get(id);
        if (timer?.handle) clearTimeout(timer.handle);
        this.timers.delete(id);
    }
}
