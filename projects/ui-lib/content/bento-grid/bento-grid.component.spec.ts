import { TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { BentoGridComponent } from './bento-grid.component';

describe('BentoGridComponent', () => {
    it('renders cards with tone, size, value and optional button', async () => {
        await TestBed.configureTestingModule({ imports: [BentoGridComponent] }).compileComponents();
        const fixture = TestBed.createComponent(BentoGridComponent);
        fixture.componentRef.setInput('title', 'En cifras');
        fixture.componentRef.setInput('items', [
            { value: '10 años', text: 'haciendo webs', tone: 'highlight', size: 'tall', button: { label: 'Hablemos', url: '/contact', linkType: LinkType.Internal } },
            { value: '48', text: 'proyectos' },
        ]);
        fixture.detectChanges();
        const el = fixture.nativeElement as HTMLElement;
        const cards = el.querySelectorAll('.bento__card');
        expect(el.querySelector('.bento__title')?.textContent).toBe('En cifras');
        expect(cards[0].getAttribute('data-tone')).toBe('highlight');
        expect(cards[0].getAttribute('data-size')).toBe('tall');
        expect(cards[0].querySelector('.bento__value')?.getAttribute('aria-label')).toBe('10 años');
        expect(cards[0].querySelector('a.bento__button')?.getAttribute('href')).toBe('/contact');
        expect(cards[1].getAttribute('data-tone')).toBe('surface');
        expect(cards[1].getAttribute('data-size')).toBe('regular');
        expect(cards[1].querySelector('a')).toBeNull();
    });
});
