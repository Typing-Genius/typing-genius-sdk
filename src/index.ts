/**
 * Typing Genius Content
 * 
 * Open-source typing test content library.
 * Provides quotes and words in multiple languages for typing practice.
 * 
 * @packageDocumentation
 */


export type {
    Quote,
    WordList,
    Difficulty,
    SupportedLanguage,
    LanguageMeta,
    AvailableContent,
    GlobalMeta,
    RandomOptions,
    QuoteFilterOptions,
    WordFilterOptions,
} from './types';


export type { LanguageContent } from './core/engine';


export {
    LANGUAGES,
    getSupportedLanguageCodes,
    getLanguageMeta,
    getAllLanguages,
    isLanguageSupported,
    getLanguagesWithContent,
} from './languages';


export {

    getQuotes,
    getFilteredQuotes,
    getRandomQuote,
    getRandomQuotes,

    getWords,
    getAllWords,
    getWordsByLength,
    getFilteredWords,
    getRandomWords,

    getContentStats,
} from './core/engine';



