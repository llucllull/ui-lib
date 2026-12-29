import { Component, HostBinding, Inject, Input, OnChanges, OnInit, Optional } from '@angular/core';
import { CloudinaryImage } from '@cloudinary/url-gen';
import { format, quality } from '@cloudinary/url-gen/actions/delivery';
import { limitFit } from '@cloudinary/url-gen/actions/resize';
import { auto } from '@cloudinary/url-gen/qualifiers/format';
import { auto as qAuto } from '@cloudinary/url-gen/qualifiers/quality';
import { CLOUDINARY_CLOUD_NAME } from '@lluc_llull/ui-lib/mapper';

/**
 * Sin el parámetro de analítica `?_a=`: cambia entre servidor y navegador, así que la URL
 * no coincidía al hidratar y la imagen se descargaba dos veces.
 */
const URL_CONFIG = { analytics: false };

/** Anchos que se ofrecen en el srcset; el navegador elige según `sizes` y la densidad de pantalla. */
export const UI_IMAGE_WIDTHS = [320, 480, 640, 800, 1024, 1280, 1600, 1920];

/**
 * Imagen de Cloudinary como `<img>` nativo con `srcset`.
 * Se pinta igual en el servidor y en el navegador, así que la hidratación la reaprovecha:
 * no se descarga dos veces ni aparece en blanco mientras carga el JavaScript.
 */
@Component({
    selector: 'ui-image',
    standalone: true,
    templateUrl: './ui-image.component.html',
    styleUrl: './ui-image.component.scss',
})
export class UiImageComponent implements OnChanges, OnInit {
    @Input({ required: true }) publicId!: string;
    @Input() cloudName?: string;
    @Input() transformations?: any;
    @Input() eager: boolean = false;
    @Input() width?: number | null;
    @Input() height?: number | null;
    @Input() alt: string = '';
    /** Ancho con el que se muestra la imagen, para que el navegador no descargue una mayor de la necesaria. */
    @Input() sizes: string = '100vw';

    img?: CloudinaryImage;
    src = '';
    srcset = '';

    constructor(@Optional() @Inject(CLOUDINARY_CLOUD_NAME) private globalCloudName?: string) {}

    ngOnInit(): void {
        this.initImage();
    }

    ngOnChanges(): void {
        this.initImage();
    }

    @HostBinding('style.--ui-image-ratio')
    get aspectRatioStyle(): string | null {
        if (this.width && this.height) {
            return `${this.width} / ${this.height}`;
        }
        return null;
    }

    private initImage(): void {
        const activeCloudName = this.cloudName || this.globalCloudName;

        if (this.publicId && activeCloudName) {
            const urlFor = (w: number) =>
                new CloudinaryImage(this.publicId, { cloudName: activeCloudName }, URL_CONFIG)
                    .delivery(format(auto()))
                    .delivery(quality(qAuto()))
                    .resize(limitFit().width(w))
                    .toURL();

            this.img = new CloudinaryImage(this.publicId, { cloudName: activeCloudName }, URL_CONFIG)
                .delivery(format(auto()))
                .delivery(quality(qAuto()))
                .resize(limitFit().width(1920));
            this.src = urlFor(1280);
            this.srcset = UI_IMAGE_WIDTHS.map((w) => `${urlFor(w)} ${w}w`).join(', ');
        } else if (!activeCloudName) {
            console.warn(
                '[UiImageComponent]: No cloudName provided. Please provide it via @Input() or the CLOUDINARY_CLOUD_NAME InjectionToken.',
            );
        }
    }
}
