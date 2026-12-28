import { mapBentoGrid, mapCaosScroll, mapImageBlock, mapImageScroll, mapPartnersSection, mapShowcaseGrid } from './index';

describe('grid content mappers', () => {
    const image = { src: '/a.jpg', alt: 'A' };
    const button = { label: 'Ver', page: 'projects', link_type: 'internal' };

    it('maps BentoGrid and falls back to safe tone and size', () => {
        const props = mapBentoGrid({ texts: { title: 'Cifras' }, items: [{ texts: { value: '+5000', text: 'visitas' }, tone: 'dark', size: 'tall', buttons: [button] }, { texts: { value: '10' }, tone: 'pink', size: 'huge' }] });
        expect(props.items[0]).toMatchObject({ value: '+5000', tone: 'dark', size: 'tall' });
        expect(props.items[0].button.label).toBe('Ver');
        expect(props.items[1]).toMatchObject({ tone: 'surface', size: 'regular' });
    });

    it('maps ImageBlock stat and image items', () => {
        const props = mapImageBlock({ items: [{ texts: { value: '100', suffix: '%', text: 'Compatibles' }, tone: 'highlight' }, { multimedia: { image } }] }, 'https://cdn.test');
        expect(props.items[0]).toMatchObject({ value: '100', suffix: '%', tone: 'highlight', image: undefined });
        expect(props.items[1].image.url).toBe('https://cdn.test/a.jpg');
    });

    it('maps ShowcaseGrid and drops items without image', () => {
        const props = mapShowcaseGrid({ texts: { title: 'Proyectos' }, items: [{ texts: { title: 'Arima', meta: '2025' }, multimedia: { image } }, { texts: { title: 'Sin imagen' } }] });
        expect(props.items.length).toBe(1);
        expect(props.items[0]).toMatchObject({ title: 'Arima', meta: '2025' });
    });

    it('maps ImageScroll', () => {
        const props = mapImageScroll({ texts: { title: 'Por qué', text: 'Intro' }, items: [{ texts: { title: 'Rápida' }, multimedia: { image } }] });
        expect(props.intro).toBe('Intro');
        expect(props.items[0].image.alt).toBe('A');
    });

    it('maps PartnersSection with grid as the default variant', () => {
        const props = mapPartnersSection({ items: [{ texts: { title: 'Nord' }, multimedia: { image }, url: 'https://nord.test' }, { texts: { title: 'Sin logo' } }] });
        expect(props.variant).toBe('grid');
        expect(props.partners).toEqual([{ name: 'Nord', image: expect.objectContaining({ alt: 'A' }), url: 'https://nord.test' }]);
        expect(mapPartnersSection({ variant: 'marquee' }).variant).toBe('marquee');
    });

    it('maps CaosScroll buttons into button and link', () => {
        const props = mapCaosScroll({ texts: { title: 'Hablemos' }, buttons: [button, { ...button, label: 'Llamar' }], multimedia: { gallery: [image, null] } });
        expect(props.button.label).toBe('Ver');
        expect(props.link.label).toBe('Llamar');
        expect(props.images.length).toBe(1);
    });
});
