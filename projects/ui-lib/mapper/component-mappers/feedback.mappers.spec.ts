import { mapAlert, mapEmptyState } from './index';

describe('feedback mappers', () => {
    it('maps Alert and falls back to info', () => {
        expect(mapAlert({ variant: 'error', texts: { title: 'Error', text: 'Revisa el formulario' }, dismissible: true })).toEqual({
            variant: 'error',
            title: 'Error',
            text: 'Revisa el formulario',
            dismissible: true,
        });
        expect(mapAlert({ variant: 'loud' }).variant).toBe('info');
        expect(mapAlert({}).dismissible).toBe(false);
    });

    it('maps EmptyState with inbox as the default icon', () => {
        const props = mapEmptyState({ texts: { title: 'Sin resultados', text: 'Prueba otra búsqueda' }, buttons: [{ label: 'Ver todo', page: 'projects', link_type: 'internal' }] });
        expect(props.icon).toBe('inbox');
        expect(props.title).toBe('Sin resultados');
        expect(props.button.label).toBe('Ver todo');
        expect(mapEmptyState({ icon: 'search' }).icon).toBe('search');
    });
});
