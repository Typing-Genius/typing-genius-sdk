/**
 * English Language Pack
 */
import type { LanguageContent } from '../core/engine';
import { Quote } from '../types';


import quotes from '../../content/en/quotes.json';
import wordsEasy from '../../content/en/words/easy.json';
import wordsMedium from '../../content/en/words/medium.json';
import wordsHard from '../../content/en/words/hard.json';


import words3Letter from '../../content/en/words/by-length/3-letter.json';
import words4Letter from '../../content/en/words/by-length/4-letter.json';
import words5Letter from '../../content/en/words/by-length/5-letter.json';
import words6Letter from '../../content/en/words/by-length/6-letter.json';
import words7Letter from '../../content/en/words/by-length/7-letter.json';
import words8Letter from '../../content/en/words/by-length/8-letter.json';
import words9Letter from '../../content/en/words/by-length/9-letter.json';

export const English: LanguageContent = {
    quotes: quotes as Quote[],
    words: {
        easy: wordsEasy.words,
        medium: wordsMedium.words,
        hard: wordsHard.words,
    },
    wordsByLength: {
        3: words3Letter.words,
        4: words4Letter.words,
        5: words5Letter.words,
        6: words6Letter.words,
        7: words7Letter.words,
        8: words8Letter.words,
        9: words9Letter.words,
    }
};

export default English;
