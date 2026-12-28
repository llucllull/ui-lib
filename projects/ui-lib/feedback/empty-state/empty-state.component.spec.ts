import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LinkType } from '@lluc_llull/ui-lib/enums';
import { EmptyStateComponent } from './empty-state.component';

describe('EmptyStateComponent', () => {
    let fixture: ComponentFixture<EmptyStateComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [EmptyStateComponent] }).compileComponents();
        fixture = TestBed.createComponent(EmptyStateComponent);
        fixture.componentRef.setInput('title', 'Sin documentos');
        fixture.componentRef.setInput('text', 'Sube el primero para compartirlo con la directiva.');
    });

    it('renders title, text and a link when there is a button', () => {
        fixture.componentRef.setInput('button', { label: 'Subir documento', url: '/upload', linkType: LinkType.Internal });
        fixture.detectChanges();
        expect(el().querySelector('.empty-state__title')?.textContent).toBe('Sin documentos');
        expect(el().querySelector('a.empty-state__button')?.getAttribute('href')).toBe('/upload');
    });

    it('renders a button that emits action when there is no link', () => {
        fixture.componentRef.setInput('actionLabel', 'Borrar filtros');
        fixture.detectChanges();
        const spy = vi.fn();
        fixture.componentInstance.action.subscribe(spy);
        (el().querySelector('button.empty-state__button') as HTMLButtonElement).click();
        expect(spy).toHaveBeenCalledOnce();
    });

    it('renders no action when none is given', () => {
        fixture.detectChanges();
        expect(el().querySelector('.empty-state__button')).toBeNull();
        expect(el().querySelector('.empty-state__icon')?.getAttribute('aria-hidden')).toBe('true');
    });
});
