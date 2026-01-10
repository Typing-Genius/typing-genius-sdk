import type { LanguageMeta, SupportedLanguage } from './types';


export const LANGUAGES: Record<SupportedLanguage, LanguageMeta> = {
    en: {
        code: 'en',
        name: 'English',
        nameEnglish: 'English',
        keyboard: 'qwerty',
        availableContent: {
            quotes: true,
            words: {
                easy: true,
                medium: true,
                hard: true,
                byLength: [3, 4, 5, 6, 7, 8, 9],
            },
        },
    },
    kg: {
        code: 'kg',
        name: 'Кыргызча',
        nameEnglish: 'Kyrgyz',
        keyboard: 'kyrgyz',
        availableContent: {
            quotes: true,
            words: {
                easy: true,
                medium: true,
                hard: true,
                byLength: [],
            },
        },
    },
    ru: {
        code: 'ru',
        name: 'Русский',
        nameEnglish: 'Russian',
        keyboard: 'jcuken',
        availableContent: {
            quotes: false,
            words: {
                easy: false,
                medium: false,
                hard: false,
                byLength: [],
            },
        },
    },
    kz: {
        code: 'kz',
        name: 'Қазақша',
        nameEnglish: 'Kazakh',
        keyboard: 'kazakh',
        availableContent: {
            quotes: false,
            words: {
                easy: false,
                medium: false,
                hard: false,
                byLength: [],
            },
        },
    },
    uz: {
        code: 'uz',
        name: "O'zbek",
        nameEnglish: 'Uzbek',
        keyboard: 'uzbek',
        availableContent: {
            quotes: false,
            words: {
                easy: false,
                medium: false,
                hard: false,
                byLength: [],
            },
        },
    },
};


export function getSupportedLanguageCodes(): SupportedLanguage[] {
    return Object.keys(LANGUAGES) as SupportedLanguage[];
}


export function getLanguageMeta(code: SupportedLanguage): LanguageMeta {
    return LANGUAGES[code];
}


export function getAllLanguages(): LanguageMeta[] {
    return Object.values(LANGUAGES);
}


export function isLanguageSupported(code: string): code is SupportedLanguage {
    return code in LANGUAGES;
}


export function getLanguagesWithContent(): LanguageMeta[] {
    return getAllLanguages().filter(
        (lang) =>
            lang.availableContent.quotes ||
            lang.availableContent.words.easy ||
            lang.availableContent.words.medium ||
            lang.availableContent.words.hard ||
            lang.availableContent.words.byLength.length > 0
    );
}
