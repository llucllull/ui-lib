import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PartnersSectionComponent } from './partners-section.component';

describe('PartnersSectionComponent', () => {
    let fixture: ComponentFixture<PartnersSectionComponent>;
    const el = () => fixture.nativeElement as HTMLElement;
    const partners = [
        { name: 'Nord', image: { url: '/nord.svg', alt: '' }, url: 'https://nord.test' },
        { name: 'Salina', image: { url: '/salina.svg', alt: '' } },
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [PartnersSectionComponent] }).compileComponents();
        fixture = TestBed.createComponent(PartnersSectionComponent);
        fixture.componentRef.setInput('title', 'Han confiado en mí');
        fixture.componentRef.setInput('partners', partners);
    });

    it('renders a grid of logos named by their alt text', () => {
        fixture.detectChanges();
        const logos = el().querySelectorAll('.partners__grid .partners__logo');
        expect(logos.length).toBe(2);
        expect(logos[0].querySelector('a')?.getAttribute('target')).toBe('_blank');
        expect(logos[0].querySelector('img')?.getAttribute('alt')).toBe('Nord');
        expect(logos[1].querySelector('a')).toBeNull();
    });

    it('duplicates the track for the marquee and hides the copy', () => {
        fixture.componentRef.setInput('variant', 'marquee');
        fixture.detectChanges();
        const tracks = el().querySelectorAll('.partners__track');
        expect(tracks.length).toBe(2);
        expect(tracks[1].getAttribute('aria-hidden')).toBe('true');
        expect(tracks[1].hasAttribute('inert')).toBe(true);
        expect(tracks[1].querySelector('a')).toBeNull();
    });
});
