import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ImageScrollComponent } from './image-scroll.component';

describe('ImageScrollComponent', () => {
    const originalIO = globalThis.IntersectionObserver;
    let callback: IntersectionObserverCallback | undefined;
    let observed: Element[];
    let fixture: ComponentFixture<ImageScrollComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        observed = [];
        (globalThis as any).IntersectionObserver = class {
            constructor(cb: IntersectionObserverCallback) {
                callback = cb;
            }
            observe(target: Element) {
                observed.push(target);
            }
            disconnect() {}
        };
        await TestBed.configureTestingModule({ imports: [ImageScrollComponent] }).compileComponents();
        fixture = TestBed.createComponent(ImageScrollComponent);
        fixture.componentRef.setInput('title', 'Por qué');
        fixture.componentRef.setInput('items', [
            { title: 'Rápida', text: 'Carga en menos de un segundo.', image: { url: '/a.jpg', alt: 'A' } },
            { title: 'Editable', image: { url: '/b.jpg', alt: 'B' } },
            { title: 'Accesible' },
        ]);
        fixture.detectChanges();
    });

    afterEach(() => {
        if (originalIO) (globalThis as any).IntersectionObserver = originalIO;
        else delete (globalThis as any).IntersectionObserver;
    });

    it('observes every step and starts with the first one active', () => {
        expect(observed.length).toBe(3);
        expect(el().querySelectorAll('.image-scroll__step')[0].getAttribute('aria-current')).toBe('step');
        expect(el().querySelectorAll('.image-scroll__slide').length).toBe(2);
        expect(el().querySelector('.image-scroll__slide')?.classList).toContain('is-active');
    });

    it('activates the step that crosses the middle of the screen', () => {
        callback?.([{ isIntersecting: true, target: observed[1] } as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
        fixture.detectChanges();
        const steps = el().querySelectorAll('.image-scroll__step');
        expect(steps[1].classList).toContain('is-active');
        expect(steps[0].hasAttribute('aria-current')).toBe(false);
        expect(el().querySelectorAll('.image-scroll__slide')[1].classList).toContain('is-active');
    });

    it('hides the decorative stage from assistive technology', () => {
        expect(el().querySelector('.image-scroll__stage')?.getAttribute('aria-hidden')).toBe('true');
    });
});
