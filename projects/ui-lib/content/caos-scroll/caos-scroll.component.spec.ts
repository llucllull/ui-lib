import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { CAOS_SLOTS, CaosScrollComponent } from './caos-scroll.component';

describe('CaosScrollComponent', () => {
    let fixture: ComponentFixture<CaosScrollComponent>;
    const el = () => fixture.nativeElement as HTMLElement;
    const images = Array.from({ length: 12 }, (_, i) => ({ url: `/img-${i}.jpg`, alt: `Imagen ${i}` }));

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [CaosScrollComponent] }).compileComponents();
        fixture = TestBed.createComponent(CaosScrollComponent);
        fixture.componentRef.setInput('title', 'Empecemos algo juntos');
        fixture.componentRef.setInput('text', 'Una llamada de 30 minutos, sin compromiso.');
        fixture.componentRef.setInput('button', { label: 'Escríbeme', url: '/contact', linkType: LinkType.Internal });
        fixture.componentRef.setInput('link', { label: 'Reservar llamada', url: '/call', linkType: LinkType.Internal });
        fixture.componentRef.setInput('images', images);
        fixture.detectChanges();
    });

    it('renders the headline, button and link', () => {
        expect(el().querySelector('.caos__title')?.textContent).toBe('Empecemos algo juntos');
        expect(el().querySelector('.caos__button')?.getAttribute('href')).toBe('/contact');
        expect(el().querySelector('.caos__link')?.getAttribute('href')).toBe('/call');
    });

    it('places at most one image per slot, as decoration', () => {
        const items = el().querySelectorAll<HTMLElement>('.caos__image');
        expect(items.length).toBe(CAOS_SLOTS.length);
        expect(el().querySelector('.caos__images')?.getAttribute('aria-hidden')).toBe('true');
        expect(items[0].querySelector('img')?.getAttribute('alt')).toBe('');
        expect(items[0].style.getPropertyValue('--x')).toBe(`${CAOS_SLOTS[0].x}%`);
        expect(items[0].style.getPropertyValue('--speed')).toBe(`${CAOS_SLOTS[0].speed}`);
    });

    it('writes a clamped scroll progress', () => {
        const section = el().querySelector('.caos') as HTMLElement;
        vi.spyOn(section, 'getBoundingClientRect').mockReturnValue({ top: -5000, height: 800 } as DOMRect);
        fixture.componentInstance.updateProgress();
        expect(section.style.getPropertyValue('--caos-p')).toBe('1.0000');
    });
});
