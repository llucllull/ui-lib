import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FocusTrapDirective } from '@lluc_llull/ui-lib/directives';
import { UiLibImageI } from '@lluc_llull/ui-lib/interfaces';
import { UiIconComponent } from '@lluc_llull/ui-lib/shared';
import { VideoSource } from './video-modal.interface';

let nextId = 0;

/** Convierte una URL de YouTube, Vimeo o un archivo de vídeo en la fuente a reproducir. */
export function resolveVideoSource(url?: string): VideoSource {
    if (!url) return { kind: 'none' };

    let parsed: URL;
    try {
        parsed = new URL(url, 'https://localhost');
    } catch {
        return { kind: 'none' };
    }

    const host = parsed.hostname.replace(/^www\./, '');

    if (host === 'youtu.be' || host.endsWith('youtube.com') || host === 'youtube-nocookie.com') {
        const id =
            host === 'youtu.be'
                ? parsed.pathname.slice(1)
                : (parsed.searchParams.get('v') ?? parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]);
        if (id && /^[\w-]{6,}$/.test(id)) {
            return { kind: 'youtube', embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
        }
        return { kind: 'none' };
    }

    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
        const id = parsed.pathname.match(/(\d{6,})/)?.[1];
        return id ? { kind: 'vimeo', embedUrl: `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1` } : { kind: 'none' };
    }

    if (/\.(mp4|webm|ogg|mov)$/i.test(parsed.pathname)) return { kind: 'file', src: url };

    return { kind: 'none' };
}

/**
 * Reproductor a pantalla completa. Acepta enlaces de YouTube (se usa
 * youtube-nocookie), Vimeo (sin seguimiento) o un archivo de vídeo propio.
 */
@Component({
    selector: 'lib-video-modal',
    imports: [UiIconComponent, FocusTrapDirective],
    templateUrl: './video-modal.component.html',
    styleUrl: './video-modal.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: {
        '[class.is-closing]': 'closing',
    },
})
export class VideoModalComponent implements OnChanges {
    @Input() url?: string;
    @Input() title?: string;
    /** Póster para los vídeos propios. */
    @Input() poster?: UiLibImageI;
    @Input() closing = false;
    @Input() closeLabel = 'Cerrar vídeo';
    @Input() unsupportedText = 'No se puede reproducir este vídeo.';

    @Output() close = new EventEmitter<void>();
    @Output() closed = new EventEmitter<void>();

    source: VideoSource = { kind: 'none' };
    safeEmbedUrl?: SafeResourceUrl;
    readonly titleId = `video-modal-title-${nextId++}`;

    constructor(private readonly sanitizer: DomSanitizer) {}

    ngOnChanges(): void {
        this.source = resolveVideoSource(this.url);
        // Solo se confía en URLs construidas aquí para YouTube y Vimeo.
        this.safeEmbedUrl =
            this.source.kind === 'youtube' || this.source.kind === 'vimeo'
                ? this.sanitizer.bypassSecurityTrustResourceUrl(this.source.embedUrl)
                : undefined;
    }

    get fileSrc(): string | undefined {
        return this.source.kind === 'file' ? this.source.src : undefined;
    }

    onTransitionEnd(event: TransitionEvent): void {
        if (this.closing && event.target === event.currentTarget && event.propertyName === 'opacity') {
            this.closed.emit();
        }
    }
}
