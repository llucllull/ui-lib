import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimelineComponent, TimelineItemComponent } from './timeline-item.component';

describe('TimelineItemComponent', () => {
    it('renders period, title with company and text', async () => {
        await TestBed.configureTestingModule({ imports: [TimelineItemComponent] }).compileComponents();
        const fixture = TestBed.createComponent(TimelineItemComponent);
        fixture.componentRef.setInput('period', '2023 – hoy');
        fixture.componentRef.setInput('title', 'Front-end developer');
        fixture.componentRef.setInput('subtitle', 'Clicktotravel');
        fixture.componentRef.setInput('text', 'Webs de hoteles con Angular.');
        fixture.detectChanges();
        const el = fixture.nativeElement as HTMLElement;
        expect(el.querySelector('.timeline-item__period')?.textContent).toBe('2023 – hoy');
        expect(el.querySelector('.timeline-item__title')?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
            'Front-end developer · Clicktotravel',
        );
        expect(el.querySelector('[style*="background-image"]')).toBeTruthy();
    });
});

describe('TimelineComponent', () => {
    let fixture: ComponentFixture<TimelineComponent>;
    const el = () => fixture.nativeElement as HTMLElement;
    const items = [
        { period: '2023 – hoy', title: 'Front-end', subtitle: 'Clicktotravel' },
        { period: '2021 – 2023', title: 'Web developer', text: 'Freelance' },
    ];

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [TimelineComponent] }).compileComponents();
        fixture = TestBed.createComponent(TimelineComponent);
        fixture.componentRef.setInput('title', 'Trayectoria');
        fixture.componentRef.setInput('items', items);
    });

    it('renders an ordered list of entries', () => {
        fixture.detectChanges();
        expect(el().querySelector('.timeline__title')?.textContent).toBe('Trayectoria');
        expect(el().querySelectorAll('ol > li lib-timeline-item').length).toBe(2);
    });

    it('uses the highlight background by default and switches to plain', () => {
        fixture.detectChanges();
        expect(el().querySelector('.timeline')?.classList).toContain('is-highlight');
        fixture.componentRef.setInput('variant', 'plain');
        fixture.detectChanges();
        expect(el().querySelector('.timeline')?.classList).not.toContain('is-highlight');
    });

    it('makes room for the image only when there is one', () => {
        fixture.detectChanges();
        expect(el().querySelector('.timeline__media')).toBeNull();
        expect(el().querySelector('.timeline__content')?.className).toContain('md:col-span-8');
        fixture.componentRef.setInput('image', { url: '/art.svg', alt: 'Ilustración' });
        fixture.detectChanges();
        expect(el().querySelector('.timeline__media img')?.getAttribute('alt')).toBe('Ilustración');
        expect(el().querySelector('.timeline__content')?.className).toContain('md:col-start-6');
    });
});
