import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TextBlockComponent } from './text-block.component';

describe('TextBlockComponent', () => {
    let fixture: ComponentFixture<TextBlockComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [TextBlockComponent] }).compileComponents();
        fixture = TestBed.createComponent(TextBlockComponent);
        fixture.componentRef.setInput('text', 'No diseño páginas: resuelvo problemas.');
    });

    it('renders a paragraph with scroll reveal by default', () => {
        fixture.detectChanges();
        const p = el().querySelector('p.text-block__text') as HTMLElement;
        expect(p.hasAttribute('scrolltextreveal')).toBe(true);
        expect(el().querySelector('blockquote')).toBeNull();
    });

    it('can render the text without the reveal', () => {
        fixture.componentRef.setInput('reveal', false);
        fixture.detectChanges();
        expect(el().querySelector('[scrolltextreveal]')).toBeNull();
        expect(el().querySelector('p')?.textContent).toContain('resuelvo problemas');
    });

    it('renders a quote with author and role', () => {
        fixture.componentRef.setInput('variant', 'quote');
        fixture.componentRef.setInput('author', 'Ana López');
        fixture.componentRef.setInput('role', 'Cliente de ejemplo');
        fixture.detectChanges();
        expect(el().querySelector('figure blockquote p')).toBeTruthy();
        expect(el().querySelector('figcaption')?.textContent).toContain('Ana López');
        expect(el().querySelector('.text-block__mark')?.getAttribute('aria-hidden')).toBe('true');
    });
});
