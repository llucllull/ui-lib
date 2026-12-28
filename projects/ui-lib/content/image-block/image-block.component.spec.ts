import { TestBed } from '@angular/core/testing';
import { ImageBlockComponent } from './image-block.component';

describe('ImageBlockComponent', () => {
    it('renders stat cards and image cards', async () => {
        await TestBed.configureTestingModule({ imports: [ImageBlockComponent] }).compileComponents();
        const fixture = TestBed.createComponent(ImageBlockComponent);
        fixture.componentRef.setInput('items', [
            { value: '100', suffix: '%', text: 'Accesible', tone: 'highlight' },
            { image: { url: '/a.jpg', alt: 'Captura' }, text: 'Panel' },
            { value: 'A a Z', text: 'Del diseño al despliegue' },
        ]);
        fixture.detectChanges();
        const el = fixture.nativeElement as HTMLElement;
        const cards = el.querySelectorAll('.image-block__card');
        expect(cards.length).toBe(3);
        expect(cards[0].getAttribute('data-tone')).toBe('highlight');
        expect(cards[0].querySelector('.image-block__suffix')?.textContent).toBe('%');
        expect(cards[1].classList).toContain('is-image');
        expect(cards[1].querySelector('img')?.getAttribute('alt')).toBe('Captura');
        expect(cards[1].querySelector('.image-block__caption')?.textContent).toBe('Panel');
        expect(cards[2].querySelector('[countup], .image-block__value span')?.textContent).toBe('A a Z');
    });
});
