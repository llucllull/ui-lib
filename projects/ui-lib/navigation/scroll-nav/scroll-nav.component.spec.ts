import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScrollNavComponent } from './scroll-nav.component';

describe('ScrollNavComponent', () => {
    const originalIO = globalThis.IntersectionObserver;
    let callback: IntersectionObserverCallback | undefined;
    let fixture: ComponentFixture<ScrollNavComponent>;
    let sections: HTMLElement[];
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        (globalThis as any).IntersectionObserver = class {
            constructor(cb: IntersectionObserverCallback) {
                callback = cb;
            }
            observe() {}
            disconnect() {}
        };
        sections = ['intro', 'stack', 'results'].map((id) => {
            const section = document.createElement('section');
            section.id = id;
            document.body.appendChild(section);
            return section;
        });
        await TestBed.configureTestingModule({ imports: [ScrollNavComponent] }).compileComponents();
        fixture = TestBed.createComponent(ScrollNavComponent);
        fixture.componentRef.setInput('items', [
            { id: 'intro', label: 'Introducción' },
            { id: 'stack', label: 'Stack' },
            { id: 'results', label: 'Resultados' },
        ]);
        fixture.detectChanges();
    });

    afterEach(() => {
        sections.forEach((s) => s.remove());
        if (originalIO) (globalThis as any).IntersectionObserver = originalIO;
        else delete (globalThis as any).IntersectionObserver;
    });

    it('starts on the first item', () => {
        const links = el().querySelectorAll('a');
        expect(links[0].getAttribute('aria-current')).toBe('location');
        expect(links[1].getAttribute('href')).toBe('#stack');
    });

    it('activates the first visible section in reading order', () => {
        const spy = vi.fn();
        fixture.componentInstance.activeChange.subscribe(spy);
        callback?.(
            [
                { isIntersecting: true, target: sections[2] },
                { isIntersecting: true, target: sections[1] },
            ] as unknown as IntersectionObserverEntry[],
            {} as IntersectionObserver,
        );
        fixture.detectChanges();
        expect(el().querySelectorAll('a')[1].classList).toContain('is-active');
        expect(spy).toHaveBeenCalledWith('stack');
    });

    it('scrolls to the section and moves focus there', () => {
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        el().querySelectorAll('a')[2].click();
        fixture.detectChanges();
        expect(scrollTo).toHaveBeenCalled();
        expect(document.activeElement).toBe(sections[2]);
        expect(sections[2].getAttribute('tabindex')).toBe('-1');
        expect(el().querySelectorAll('a')[2].getAttribute('aria-current')).toBe('location');
    });
});
