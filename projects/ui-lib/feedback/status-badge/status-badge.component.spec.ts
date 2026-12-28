import { TestBed } from '@angular/core/testing';
import { StatusBadgeComponent } from './status-badge.component';

describe('StatusBadgeComponent', () => {
    it('renders the label with status and live state', async () => {
        await TestBed.configureTestingModule({ imports: [StatusBadgeComponent] }).compileComponents();
        const fixture = TestBed.createComponent(StatusBadgeComponent);
        fixture.componentRef.setInput('label', 'En directo');
        fixture.componentRef.setInput('status', 'error');
        fixture.componentRef.setInput('live', true);
        fixture.detectChanges();
        const badge = fixture.nativeElement.querySelector('.status-badge') as HTMLElement;
        expect(badge.textContent?.trim()).toBe('En directo');
        expect(badge.getAttribute('data-status')).toBe('error');
        expect(badge.classList).toContain('is-live');
        expect(badge.querySelector('.status-badge__dot')?.getAttribute('aria-hidden')).toBe('true');
    });
});
