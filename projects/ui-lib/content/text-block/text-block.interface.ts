export interface TextBlockI {
    text?: string;
    author?: string;
    role?: string;
    variant?: 'text' | 'quote';
    reveal?: boolean;
}
