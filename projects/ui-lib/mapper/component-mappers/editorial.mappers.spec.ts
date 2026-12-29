import { mapFeatureGrid, mapTextBlock, mapTimeline, mapWorkList } from './index';

describe('editorial content mappers', () => {
    const button = { label: 'Ver', page: 'projects/arima', link_type: 'internal' };
    const image = { src: '/a.jpg', alt: 'A' };

    it('maps Timeline and defaults to the highlight variant', () => {
        const props = mapTimeline(
            { texts: { title: 'Work' }, multimedia: { image }, items: [{ texts: { period: '2023 – hoy', title: 'Front-end', subtitle: 'Clicktotravel', text: 'Angular' } }] },
            'https://cdn.test',
        );
        expect(props.image.url).toBe('https://cdn.test/a.jpg');
        expect(props.variant).toBe('highlight');
        expect(props.items[0]).toEqual({ period: '2023 – hoy', title: 'Front-end', subtitle: 'Clicktotravel', text: 'Angular' });
        expect(mapTimeline({ variant: 'plain' }).variant).toBe('plain');
    });

    it('maps WorkList items with link and preview image', () => {
        const props = mapWorkList({ texts: { title: 'Work', text: 'Intro' }, items: [{ texts: { title: 'arima.com', meta: '2023 – 2026' }, buttons: [button], multimedia: { image } }] });
        expect(props.intro).toBe('Intro');
        expect(props.items[0].meta).toBe('2023 – 2026');
        expect(props.items[0].link.url).toBe('projects/arima');
        expect(props.items[0].image.alt).toBe('A');
        expect(mapWorkList({}).items).toEqual([]);
    });

    it('maps FeatureGrid', () => {
        const props = mapFeatureGrid({ texts: { pretitle: 'Novedades' }, buttons: [button], items: [{ icon: 'search', texts: { title: 'Buscador', text: 'Rápido', tag: 'Nuevo' } }] });
        expect(props.button.label).toBe('Ver');
        expect(props.items[0]).toMatchObject({ icon: 'search', title: 'Buscador', tag: 'Nuevo', link: undefined });
    });

    it('maps TextBlock with reveal on by default', () => {
        expect(mapTextBlock({ texts: { text: 'Hola' } })).toEqual({ text: 'Hola', author: undefined, role: undefined, variant: 'text', reveal: true });
        expect(mapTextBlock({ variant: 'quote', reveal: false }).reveal).toBe(false);
    });
});
