export * from './404.mapper';
export * from './category-progress.mapper';
export * from './contact-minimal.mapper';
export * from './contact-form.mapper';
export * from './header-clear.mapper';
export * from './hero-section.mapper';
export * from './lang-modal.mapper';
export * from './legal-footer.mapper';
export * from './links-footer.mapper';
export * from './nav-modal.mapper';
export * from './section-intro.mapper';
export * from './social-footer.mapper';
export * from './split-previewer.mapper';
export * from './visual-footer.mapper';
export * from './media-split.mapper';
export * from './stacked-rows.mapper';
export * from './mosaic-parallax.mapper';
export * from './content-document.mapper';
export * from './columns-footer.mapper';
export * from './split-showcase.mapper';
export * from './asymmetric-media.mapper';
export * from './media-intro.mapper';
export * from './columns-media-stacked.mapper';
export * from './mosaic-grid.mapper';
export * from './text-mosaic-hero.mapper';
export * from './cta-footer.mapper';
export * from './header-centered.mapper';
export * from './header-minimal.mapper';
export * from './header-compact.mapper';
export * from './header-links.mapper';
export * from './info-modal.mapper';
export * from './gallery-modal.mapper';
export * from './video-modal.mapper';
export * from './timeline.mapper';
export * from './work-list.mapper';
export * from './feature-grid.mapper';
export * from './text-block.mapper';
export * from './bento-grid.mapper';
export * from './image-block.mapper';
export * from './showcase-grid.mapper';
export * from './image-scroll.mapper';
export * from './partners-section.mapper';
export * from './caos-scroll.mapper';
export * from './alert.mapper';
export * from './empty-state.mapper';
export * from './breadcrumbs.mapper';

import { map404 } from './404.mapper';
import { mapCategoryProgress } from './category-progress.mapper';
import { mapContactMinimal } from './contact-minimal.mapper';
import { mapContactForm } from './contact-form.mapper';
import { mapHeaderClear } from './header-clear.mapper';
import { mapHeroSection } from './hero-section.mapper';
import { mapLangModal } from './lang-modal.mapper';
import { mapLegalFooter } from './legal-footer.mapper';
import { mapLinksFooter } from './links-footer.mapper';
import { mapMediaSplit } from './media-split.mapper';
import { mapSectionIntro } from './section-intro.mapper';
import { mapSocialFooter } from './social-footer.mapper';
import { mapSplitPreviewer } from './split-previewer.mapper';
import { mapStackedRows } from './stacked-rows.mapper';
import { mapVisualFooter } from './visual-footer.mapper';
import { mapMosaicParallax } from './mosaic-parallax.mapper';
import { mapContentDocument } from './content-document.mapper';
import { mapColumnsFooter } from './columns-footer.mapper';
import { mapSplitShowcase } from './split-showcase.mapper';
import { mapAsymmetricMedia } from './asymmetric-media.mapper';
import { mapMediaIntro } from './media-intro.mapper';
import { mapColumnsMediaStacked } from './columns-media-stacked.mapper';
import { mapMosaicGrid } from './mosaic-grid.mapper';
import { mapTextMosaicHero } from './text-mosaic-hero.mapper';
import { mapCtaFooter } from './cta-footer.mapper';
import { mapHeaderCentered } from './header-centered.mapper';
import { mapHeaderMinimal } from './header-minimal.mapper';
import { mapHeaderCompact } from './header-compact.mapper';
import { mapInfoModal } from './info-modal.mapper';
import { mapGalleryModal } from './gallery-modal.mapper';
import { mapVideoModal } from './video-modal.mapper';
import { mapTimeline } from './timeline.mapper';
import { mapWorkList } from './work-list.mapper';
import { mapFeatureGrid } from './feature-grid.mapper';
import { mapTextBlock } from './text-block.mapper';
import { mapBentoGrid } from './bento-grid.mapper';
import { mapImageBlock } from './image-block.mapper';
import { mapShowcaseGrid } from './showcase-grid.mapper';
import { mapImageScroll } from './image-scroll.mapper';
import { mapPartnersSection } from './partners-section.mapper';
import { mapCaosScroll } from './caos-scroll.mapper';
import { mapAlert } from './alert.mapper';
import { mapEmptyState } from './empty-state.mapper';
import { mapBreadcrumbs } from './breadcrumbs.mapper';

export const componentMappers: Record<string, (props: any, cdn?: string) => any> = {
    'hero-section': mapHeroSection,
    'header-clear': mapHeaderClear,
    'lang-modal': mapLangModal,
    'section-intro': mapSectionIntro,
    'category-progress': mapCategoryProgress,
    'links-footer': mapLinksFooter,
    'legal-footer': mapLegalFooter,
    'social-footer': mapSocialFooter,
    'visual-footer': mapVisualFooter,
    'not-found': map404,
    'split-previewer': mapSplitPreviewer,
    'contact-minimal': mapContactMinimal,
    'contact-form': mapContactForm,
    'media-split': mapMediaSplit,
    'stacked-rows': mapStackedRows,
    'mosaic-parallax': mapMosaicParallax,
    'content-document': mapContentDocument,
    'columns-footer': mapColumnsFooter,
    'split-showcase': mapSplitShowcase,
    'asymmetric-media': mapAsymmetricMedia,
    'media-intro': mapMediaIntro,
    'columns-media-stacked': mapColumnsMediaStacked,
    'mosaic-grid': mapMosaicGrid,
    'text-mosaic-hero': mapTextMosaicHero,
    'cta-footer': mapCtaFooter,
    'header-centered': mapHeaderCentered,
    'header-minimal': mapHeaderMinimal,
    'header-compact': mapHeaderCompact,
    'info-modal': mapInfoModal,
    'gallery-modal': mapGalleryModal,
    'video-modal': mapVideoModal,
    'timeline': mapTimeline,
    'work-list': mapWorkList,
    'feature-grid': mapFeatureGrid,
    'text-block': mapTextBlock,
    'bento-grid': mapBentoGrid,
    'image-block': mapImageBlock,
    'showcase-grid': mapShowcaseGrid,
    'image-scroll': mapImageScroll,
    'partners-section': mapPartnersSection,
    'caos-scroll': mapCaosScroll,
    'alert': mapAlert,
    'empty-state': mapEmptyState,
    'breadcrumbs': mapBreadcrumbs,
};
