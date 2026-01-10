/**
 * Typing Genius Content - Type Definitions
 * 
 * Core types for typing test content structure.
 * These types ensure consistency across all content contributions.
 */



/**
 * A quote for typing practice
 */
export interface Quote {
    /** The quote text to type */
    text: string;
    /** Optional author of the quote */
    author?: string;
    /** Optional source (book, movie, etc.) */
    source?: string;
}

/**
 * A word list with metadata
 */
export interface WordList {
    /** The language code (ISO 639-1) */
    language: string;
    /** Difficulty level */
    difficulty?: Difficulty;
    /** Category description */
    category?: string;
    /** Word length (for by-length lists) */
    wordLength?: number;
    /** The actual words */
    words: string[];
}

/**
 * Word difficulty levels
 */
export type Difficulty = 'easy' | 'medium' | 'hard';



/**
 * Supported language codes
 * Add new languages here as they become available
 */
export type SupportedLanguage = 'en' | 'kg' | 'ru' | 'kz' | 'uz';

/**
 * Language metadata describing available content
 */
export interface LanguageMeta {
    /** ISO 639-1 language code */
    code: SupportedLanguage;
    /** Language name in the native language */
    name: string;
    /** Language name in English */
    nameEnglish: string;
    /** Default keyboard layout identifier */
    keyboard: string;
    /** RTL (right-to-left) language */
    rtl?: boolean;
    /** Available content for this language */
    availableContent: AvailableContent;
}

/**
 * Describes what content is available for a language
 */
export interface AvailableContent {
    /** Whether quotes are available */
    quotes: boolean;
    /** Word content availability */
    words: {
        easy: boolean;
        medium: boolean;
        hard: boolean;
        /** Available word lengths for by-length word lists */
        byLength: number[];
    };
}



/**
 * Global content metadata
 */
export interface GlobalMeta {
    /** Package version */
    version: string;
    /** Last updated timestamp */
    lastUpdated: string;
    /** List of available languages */
    languages: SupportedLanguage[];
}



/**
 * Options for getting random content
 */
export interface RandomOptions {
    /** Number of items to return */
    count?: number;
    /** Minimum length (for words or quotes) */
    minLength?: number;
    /** Maximum length (for words or quotes) */
    maxLength?: number;
    /** Exclude items (for avoiding repeats) */
    exclude?: string[];
}

/**
 * Options for filtering quotes
 */
export interface QuoteFilterOptions {
    /** Minimum quote length in characters */
    minLength?: number;
    /** Maximum quote length in characters */
    maxLength?: number;
    /** Filter by author */
    author?: string;
}

/**
 * Options for filtering words
 */
export interface WordFilterOptions {
    /** Minimum word length */
    minLength?: number;
    /** Maximum word length */
    maxLength?: number;
    /** Exact word length */
    length?: number;
}
