import { ComponentFixture, TestBed } from '@angular/core/testing';
import { resolveVideoSource, VideoModalComponent } from './video-modal.component';

describe('resolveVideoSource', () => {
    it('turns YouTube links into privacy-enhanced embeds', () => {
        for (const url of [
            'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            'https://youtu.be/dQw4w9WgXcQ',
            'https://youtube.com/shorts/dQw4w9WgXcQ',
        ]) {
            expect(resolveVideoSource(url)).toEqual({
                kind: 'youtube',
                embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0',
            });
        }
    });

    it('turns Vimeo links into do-not-track embeds', () => {
        expect(resolveVideoSource('https://vimeo.com/76979871')).toEqual({
            kind: 'vimeo',
            embedUrl: 'https://player.vimeo.com/video/76979871?autoplay=1&dnt=1',
        });
    });

    it('accepts video files and rejects anything else', () => {
        expect(resolveVideoSource('/videos/demo.mp4')).toEqual({ kind: 'file', src: '/videos/demo.mp4' });
        expect(resolveVideoSource('https://evil.test/embed')).toEqual({ kind: 'none' });
        expect(resolveVideoSource('javascript:alert(1)')).toEqual({ kind: 'none' });
        expect(resolveVideoSource(undefined)).toEqual({ kind: 'none' });
    });
});

describe('VideoModalComponent', () => {
    let fixture: ComponentFixture<VideoModalComponent>;
    const el = () => fixture.nativeElement as HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({ imports: [VideoModalComponent] }).compileComponents();
        fixture = TestBed.createComponent(VideoModalComponent);
    });

    it('renders an iframe for YouTube with the title', () => {
        fixture.componentRef.setInput('url', 'https://youtu.be/dQw4w9WgXcQ');
        fixture.componentRef.setInput('title', 'Making of');
        fixture.detectChanges();
        expect(el().querySelector('iframe')?.getAttribute('src')).toContain('youtube-nocookie.com/embed/dQw4w9WgXcQ');
        expect(el().querySelector('.video-modal__title')?.textContent).toBe('Making of');
    });

    it('renders a native video for files and a message for unsupported links', () => {
        fixture.componentRef.setInput('url', '/demo.webm');
        fixture.detectChanges();
        expect(el().querySelector('video')?.getAttribute('src')).toBe('/demo.webm');

        fixture.componentRef.setInput('url', 'https://example.com/page');
        fixture.detectChanges();
        expect(el().querySelector('.video-modal__empty')).toBeTruthy();
    });

    it('closes once from the close button and when clicking outside the video', () => {
        fixture.componentRef.setInput('url', '/demo.mp4');
        fixture.detectChanges();
        const close = vi.fn();
        fixture.componentInstance.close.subscribe(close);
        (el().querySelector('.video-modal__close') as HTMLElement).click();
        (el().querySelector('.video-modal__content') as HTMLElement).click();
        (el().querySelector('.video-modal') as HTMLElement).click();
        expect(close).toHaveBeenCalledTimes(2);
    });
});
