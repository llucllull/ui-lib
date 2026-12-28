import { mapGalleryModal, mapInfoModal, mapVideoModal } from './index';

describe('modal mappers', () => {
    it('maps InfoModal', () => {
        const props = mapInfoModal({ texts: { title: 'Info', text: '<p>Hola</p>' }, icon: 'info', buttons: [{ label: 'OK', link_type: 'none' }] });
        expect(props).toMatchObject({ title: 'Info', text: '<p>Hola</p>', icon: 'info' });
        expect(props.actions[0].label).toBe('OK');
        expect(mapInfoModal({}).icon).toBeUndefined();
    });

    it('maps GalleryModal with the CDN and a numeric start index', () => {
        const props = mapGalleryModal({ multimedia: { images: [{ src: '/a.jpg', alt: 'A' }] }, startIndex: '2' }, 'https://cdn.test');
        expect(props.images[0].url).toBe('https://cdn.test/a.jpg');
        expect(props.startIndex).toBe(2);
        expect(mapGalleryModal(undefined).startIndex).toBe(0);
    });

    it('maps VideoModal from multimedia.video or url', () => {
        expect(mapVideoModal({ multimedia: { video: { url: 'https://youtu.be/x' } } }).url).toBe('https://youtu.be/x');
        expect(mapVideoModal({ url: '/v.mp4', texts: { title: 'T' } })).toMatchObject({ url: '/v.mp4', title: 'T', poster: undefined });
    });
});
