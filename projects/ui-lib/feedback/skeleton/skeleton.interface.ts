export type SkeletonVariant = 'text' | 'rect' | 'circle' | 'card';

export interface SkeletonI {
    variant?: SkeletonVariant;
    lines?: number;
    width?: string;
    height?: string;
}
