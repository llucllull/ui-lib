import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GalleryModalComponent } from './gallery-modal.component';

describe('GalleryModalComponent', () => {
    let fixture: ComponentFixture<GalleryModalComponent>;
    let component: GalleryModalComponent;
    const el = () => fixture.nativeElement as HTMLElement;
    const images = [1, 2, 3].map((n) => ({ url: `/img-${n}.jpg`, alt: `Foto ${n}` }));
    const key = (k: string) =>
        el().querySelector('[role="dialog"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [GalleryModalComponent] }).compileComponents();
        fixture = TestBed.createComponent(GalleryModalComponent);
        component = fixture.componentInstance;
        fixture.componentRef.setInput('images', images);
        fixture.componentRef.setInput('startIndex', 1);
        fixture.detectChanges();
    });

    it('starts at the given index with a padded counter', () => {
        expect(el().querySelector('.gallery-modal__image')?.getAttribute('src')).toBe('/img-2.jpg');
        expect(el().querySelector('.gallery-modal__counter span')?.textContent).toBe('02');
        expect(el().querySelector('.gallery-modal__counter-total')?.textContent?.trim()).toBe('/ 03');
        expect(el().querySelector('.gallery-modal__caption')?.textContent).toBe('Foto 2');
    });

    it('navigates with arrows, keyboard and thumbnails, looping at the ends', () => {
        const changes: number[] = [];
        component.indexChange.subscribe((i) => changes.push(i));
        key('ArrowRight');
        key('ArrowRight');
        (el().querySelector('.gallery-modal__nav.is-prev') as HTMLElement).click();
        (el().querySelectorAll('.gallery-modal__thumb')[1] as HTMLElement).click();
        fixture.detectChanges();
        expect(changes).toEqual([2, 0, 2, 1]);
        expect(el().querySelectorAll('.gallery-modal__thumb')[1].getAttribute('aria-current')).toBe('true');
    });

    it('changes image with a swipe', () => {
        component.onPointerDown({ clientX: 300 } as PointerEvent);
        component.onPointerUp({ clientX: 200 } as PointerEvent);
        expect(component.index).toBe(2);
        component.onPointerDown({ clientX: 200 } as PointerEvent);
        component.onPointerUp({ clientX: 230 } as PointerEvent);
        expect(component.index).toBe(2);
    });

    it('clamps an out of range start index and hides navigation for one image', () => {
        fixture.componentRef.setInput('images', [images[0]]);
        fixture.componentRef.setInput('startIndex', 9);
        fixture.detectChanges();
        expect(component.index).toBe(0);
        expect(el().querySelector('.gallery-modal__nav')).toBeNull();
        expect(el().querySelector('.gallery-modal__thumbs')).toBeNull();
    });
});
