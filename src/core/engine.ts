/**
 * Core Typing Engine
 * 
 * Pure functions for managing and retrieving typing content.
 * These functions require content to be passed in, ensuring tree-shaking works.
 */

import type {
    Quote,
    Difficulty,
    QuoteFilterOptions,
    WordFilterOptions,
    RandomOptions,
} from '../types';

export interface LanguageContent {
    quotes: Quote[];
    words: {
        easy: string[];
        medium: string[];
        hard: string[];
    };
    wordsByLength?: Record<number, string[]>;
}




export function getQuotes(content: LanguageContent): Quote[] {
    return content.quotes || [];
}


export function getFilteredQuotes(
    content: LanguageContent,
    options: QuoteFilterOptions = {}
): Quote[] {
    let quotes = getQuotes(content);

    if (options.minLength !== undefined) {
        quotes = quotes.filter((q) => q.text.length >= options.minLength!);
    }
    if (options.maxLength !== undefined) {
        quotes = quotes.filter((q) => q.text.length <= options.maxLength!);
    }
    if (options.author !== undefined) {
        const authorLower = options.author.toLowerCase();
        quotes = quotes.filter((q) =>
            q.author?.toLowerCase().includes(authorLower)
        );
    }

    return quotes;
}


export function getRandomQuote(content: LanguageContent): Quote | null {
    const quotes = getQuotes(content);
    if (quotes.length === 0) return null;
    return quotes[Math.floor(Math.random() * quotes.length)];
}


export function getRandomQuotes(
    content: LanguageContent,
    options: RandomOptions = {}
): Quote[] {
    const { count = 1, exclude = [] } = options;
    let quotes = getQuotes(content);

    if (options.minLength !== undefined) {
        quotes = quotes.filter((q) => q.text.length >= options.minLength!);
    }
    if (options.maxLength !== undefined) {
        quotes = quotes.filter((q) => q.text.length <= options.maxLength!);
    }
    if (exclude.length > 0) {
        quotes = quotes.filter((q) => !exclude.includes(q.text));
    }

    // Shuffle and take count
    const shuffled = [...quotes].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}




export function getWords(content: LanguageContent, difficulty: Difficulty): string[] {
    return content.words?.[difficulty] || [];
}


export function getAllWords(content: LanguageContent): string[] {
    if (!content.words) return [];
    return [
        ...(content.words.easy || []),
        ...(content.words.medium || []),
        ...(content.words.hard || [])
    ];
}


export function getWordsByLength(content: LanguageContent, length: number): string[] {
    return content.wordsByLength?.[length] || [];
}


export function getFilteredWords(
    content: LanguageContent,
    difficulty: Difficulty,
    options: WordFilterOptions = {}
): string[] {
    let words = getWords(content, difficulty);

    if (options.length !== undefined) {
        words = words.filter((w) => w.length === options.length);
    } else {
        if (options.minLength !== undefined) {
            words = words.filter((w) => w.length >= options.minLength!);
        }
        if (options.maxLength !== undefined) {
            words = words.filter((w) => w.length <= options.maxLength!);
        }
    }

    return words;
}


export function getRandomWords(
    content: LanguageContent,
    difficulty: Difficulty,
    options: RandomOptions = {}
): string[] {
    const { count = 10, exclude = [] } = options;
    let words = getWords(content, difficulty);

    if (options.minLength !== undefined) {
        words = words.filter((w) => w.length >= options.minLength!);
    }
    if (options.maxLength !== undefined) {
        words = words.filter((w) => w.length <= options.maxLength!);
    }
    if (exclude.length > 0) {
        words = words.filter((w) => !exclude.includes(w));
    }

    // Shuffle and take count
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}




export function getContentStats(content: LanguageContent) {
    return {
        quotes: getQuotes(content).length,
        words: {
            easy: getWords(content, 'easy').length,
            medium: getWords(content, 'medium').length,
            hard: getWords(content, 'hard').length,
            total: getAllWords(content).length,
        },
        byLength: Object.entries(content.wordsByLength || {}).map(([len, words]) => ({
            length: parseInt(len),
            count: words.length,
        })),
    };
}
