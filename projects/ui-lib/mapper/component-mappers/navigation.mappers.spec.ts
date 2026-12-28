import { mapBreadcrumbs } from './index';

describe('navigation mappers', () => {
    it('maps breadcrumb items from CMS buttons', () => {
        const props = mapBreadcrumbs({
            items: [
                { label: 'Inicio', page: 'es', link_type: 'internal' },
                { label: 'Proyectos', page: 'es/projects', link_type: 'internal' },
                { label: 'CE Cardassar', page: 'es/projects/cardassar', link_type: 'internal' },
            ],
        });
        expect(props.items.map((i: any) => i.label)).toEqual(['Inicio', 'Proyectos', 'CE Cardassar']);
        expect(props.items[1].url).toBe('es/projects');
        expect(mapBreadcrumbs({}).items).toEqual([]);
    });
});
