/**
 * Kyrgyz Language Pack
 */
import type { LanguageContent } from '../core/engine';
import { Quote } from '../types';


import quotes from '../../content/kg/quotes.json';
import wordsEasy from '../../content/kg/words/easy.json';
import wordsMedium from '../../content/kg/words/medium.json';
import wordsHard from '../../content/kg/words/hard.json';

export const Kyrgyz: LanguageContent = {
    quotes: quotes as Quote[],
    words: {
        easy: wordsEasy.words,
        medium: wordsMedium.words,
        hard: wordsHard.words,
    },
    wordsByLength: {} // Add if available
};

export default Kyrgyz;
