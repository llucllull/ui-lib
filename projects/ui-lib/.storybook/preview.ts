import { componentWrapperDecorator, type Decorator, type Preview } from '@storybook/angular-vite';

/**
 * Sincroniza el tema del toolbar con `:root[data-theme]`, que es donde
 * main.css define todas las variables (--content-bg, --text-primary, ...).
 */
const withTheme: Decorator = (story, context) => {
    const theme = context.globals['theme'] ?? 'light';
    document.documentElement.setAttribute('data-theme', theme);
    return story();
};

const preview: Preview = {
    decorators: [
        withTheme,
        // Todas las historias van dentro del contenedor de rejilla de la lib.
        componentWrapperDecorator(
            (story) => `
      <main class="main-grid">
        ${story}
      </main>
    `,
        ),
    ],
    globalTypes: {
        theme: {
            description: 'Tema de la librería',
            toolbar: {
                title: 'Tema',
                icon: 'mirror',
                items: [
                    { value: 'light', title: 'Claro', icon: 'sun' },
                    { value: 'dark', title: 'Oscuro', icon: 'moon' },
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: {
        theme: 'light',
        viewport: { value: 'desktop', isRotated: false },
    },
    parameters: {
        layout: 'fullscreen',
        docs: {
            // Cada historia en su iframe: los componentes usan position: fixed, 100vh, etc.
            inlineStories: false,
        },
        viewport: {
            options: {
                mobile: { name: 'Mobile (375×667)', styles: { width: '375px', height: '667px' }, type: 'mobile' },
                tablet: { name: 'Tablet (768×1024)', styles: { width: '768px', height: '1024px' }, type: 'tablet' },
                desktop: { name: 'Desktop (1440×900)', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
            },
        },
        controls: {
            expanded: true,
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
        options: {
            storySort: {
                order: ['Introducción', 'Content', 'Headers', 'Footers', 'Forms', 'Modals', 'Feedback', 'Effects', 'Shared'],
            },
        },
    },
};

export default preview;
