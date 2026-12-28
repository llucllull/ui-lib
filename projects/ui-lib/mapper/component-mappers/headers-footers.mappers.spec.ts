import { mapCtaFooter, mapHeaderCentered, mapHeaderCompact, mapHeaderLinks, mapHeaderMinimal } from './index';

describe('header and CTA footer mappers', () => {
    const image = { src: '/logo.svg', alt: 'Logo' };
    const button = (label: string, page = label.toLowerCase()) => ({ label, page, link_type: 'internal' });

    it('maps CMS links with children for headers', () => {
        const links = mapHeaderLinks({
            links: [{ ...button('Explore'), children: [button('Hotels'), button('Villas')] }, button('News'), null],
        });
        expect(links.length).toBe(2);
        expect(links[0].children?.map((child) => child.label)).toEqual(['Hotels', 'Villas']);
        expect(links[1]).toMatchObject({ label: 'News', url: 'news', name: 'News', linkType: 'internal' });
    });

    it('uses the navigation object when there is one', () => {
        const navigation = { items: [{ slug: 'home', label: { ca: 'Inici' } }] };
        expect(mapHeaderLinks({ navigation, lang: 'ca' })[0]).toMatchObject({ label: 'Inici', url: '/ca' });
        expect(mapHeaderLinks({})).toEqual([]);
    });

    it('maps HeaderCentered', () => {
        const props = mapHeaderCentered(
            { logo: image, texts: { title: 'Brand' }, home: button('Inicio', 'home'), links: [button('About')], secondary: button('Sign in'), cta: { label: 'Shop', url: 'https://shop.test', link_type: 'external' } },
            'https://cdn.test',
        );
        expect(props.logo.url).toBe('https://cdn.test/logo.svg');
        expect(props.logoDark).toBeUndefined();
        expect(props.logoText).toBe('Brand');
        expect(props.homeLink.url).toBe('');
        expect(props.secondaryAction.label).toBe('Sign in');
        expect(props.cta).toMatchObject({ url: 'https://shop.test', linkType: 'external' });
    });

    it('maps HeaderMinimal and keeps the default menu label unless the CMS sends one', () => {
        expect(mapHeaderMinimal({ links: [button('Works')] }).navItems.length).toBe(1);
        expect('menuLabel' in mapHeaderMinimal({})).toBe(false);
        expect(mapHeaderMinimal({ texts: { menu: 'Menu' } }).menuLabel).toBe('Menu');
    });

    it('maps HeaderCompact with badge and actions', () => {
        const props = mapHeaderCompact({ texts: { title: 'Adnight', badge: 'AMS' }, cta: button('Tickets') });
        expect(props.badge).toBe('AMS');
        expect(props.cta.label).toBe('Tickets');
        expect(props.secondaryAction).toBeUndefined();
    });

    it('maps CtaFooter', () => {
        const props = mapCtaFooter({
            texts: { title: 'Hablemos', legal: '© 2026', wordmark: 'Lluc' },
            buttons: [button('Email')],
            columns: [{ texts: { title: 'Legal' }, buttons: [button('Privacidad')] }],
        });
        expect(props).toMatchObject({ title: 'Hablemos', legal: '© 2026', wordmark: 'Lluc' });
        expect(props.actions[0].label).toBe('Email');
        expect(props.columns[0].items[0].label).toBe('Privacidad');
        expect(mapCtaFooter(undefined).columns).toEqual([]);
    });
});
