/**
 * Content Migration Script
 * 
 * Converts existing typing-genius content to the new package format.
 * Run with: node scripts/migrate-content.js
 */

const fs = require('fs');
const path = require('path');

const SOURCE_DIR = path.join(__dirname, '../../typing-genius/src/game/words');
const CONTENT_DIR = path.join(__dirname, '../content');

// Helper to read JSON file
function readJson(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(content);
    } catch (e) {
        console.error(`Error reading ${filePath}:`, e.message);
        return null;
    }
}

// Helper to write JSON file
function writeJson(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
    console.log(`✓ Created: ${path.relative(CONTENT_DIR, filePath)}`);
}

// Convert quotes format: { Quote: "..." } -> { text: "..." }
function convertQuotes(quotes) {
    return quotes.map((q) => ({
        text: q.Quote || q.text,
        author: q.Author || q.author,
        source: q.Source || q.source,
    }));
}

// Convert word list format to new format with metadata
function convertWordList(words, lang, difficulty) {
    return {
        language: lang,
        difficulty: difficulty,
        words: Array.isArray(words) ? words : words.words || [],
    };
}

// Convert by-length word list
function convertByLengthWordList(words, lang, length) {
    const wordArray = Array.isArray(words) ? words : words.words || [];
    return {
        language: lang,
        wordLength: length,
        words: wordArray.map(w => w.toLowerCase()),
    };
}

console.log('🚀 Starting content migration...\n');


console.log('📁 Migrating English content...');


const enQuotesSource = readJson(path.join(SOURCE_DIR, 'quotes.json'));
if (enQuotesSource) {
    writeJson(
        path.join(CONTENT_DIR, 'en/quotes.json'),
        convertQuotes(enQuotesSource)
    );
}


const lengthFiles = {
    3: 'three-letter-words.json',
    4: 'four-letter-words.json',
    5: 'five-letter-words.json',
    6: 'six-letter-words.json',
    7: 'seven-letter-words.json',
    8: 'eight-letter-words.json',
    9: 'nine-letter-words.json',
};

for (const [length, filename] of Object.entries(lengthFiles)) {
    const source = readJson(path.join(SOURCE_DIR, filename));
    if (source) {
        writeJson(
            path.join(CONTENT_DIR, `en/words/by-length/${length}-letter.json`),
            convertByLengthWordList(source, 'en', parseInt(length))
        );
    }
}

// Create easy/medium/hard from length-based words
const allEnWords = [];
for (const [length, filename] of Object.entries(lengthFiles)) {
    const source = readJson(path.join(SOURCE_DIR, filename));
    if (source) {
        allEnWords.push(...(Array.isArray(source) ? source : source.words || []));
    }
}

// Split into easy (3-4 letters), medium (5-6), hard (7+)
const enEasy = allEnWords.filter(w => w.length <= 4).map(w => w.toLowerCase());
const enMedium = allEnWords.filter(w => w.length >= 5 && w.length <= 6).map(w => w.toLowerCase());
const enHard = allEnWords.filter(w => w.length >= 7).map(w => w.toLowerCase());

writeJson(path.join(CONTENT_DIR, 'en/words/easy.json'), {
    language: 'en',
    difficulty: 'easy',
    description: 'Common short words (3-4 letters)',
    words: enEasy,
});

writeJson(path.join(CONTENT_DIR, 'en/words/medium.json'), {
    language: 'en',
    difficulty: 'medium',
    description: 'Medium-length words (5-6 letters)',
    words: enMedium,
});

writeJson(path.join(CONTENT_DIR, 'en/words/hard.json'), {
    language: 'en',
    difficulty: 'hard',
    description: 'Longer words (7+ letters)',
    words: enHard,
});


console.log('\n📁 Migrating Kyrgyz content...');


const kgQuotesSource = readJson(path.join(SOURCE_DIR, 'quotes-kg.json'));
if (kgQuotesSource) {
    writeJson(
        path.join(CONTENT_DIR, 'kg/quotes.json'),
        convertQuotes(kgQuotesSource)
    );
}


const kgEasySource = readJson(path.join(SOURCE_DIR, 'easy-words-kg.json'));
if (kgEasySource) {
    writeJson(
        path.join(CONTENT_DIR, 'kg/words/easy.json'),
        convertWordList(kgEasySource, 'kg', 'easy')
    );
}

const kgMediumSource = readJson(path.join(SOURCE_DIR, 'medium-words-kg.json'));
if (kgMediumSource) {
    writeJson(
        path.join(CONTENT_DIR, 'kg/words/medium.json'),
        convertWordList(kgMediumSource, 'kg', 'medium')
    );
}

const kgHardSource = readJson(path.join(SOURCE_DIR, 'hard-words-kg.json'));
if (kgHardSource) {
    writeJson(
        path.join(CONTENT_DIR, 'kg/words/hard.json'),
        convertWordList(kgHardSource, 'kg', 'hard')
    );
}

console.log('\n✅ Migration complete!');

// Print summary
console.log('\n📊 Summary:');
if (enQuotesSource) console.log(`   English quotes: ${enQuotesSource.length}`);
console.log(`   English words (easy): ${enEasy.length}`);
console.log(`   English words (medium): ${enMedium.length}`);
console.log(`   English words (hard): ${enHard.length}`);
if (kgQuotesSource) console.log(`   Kyrgyz quotes: ${kgQuotesSource.length}`);
if (kgEasySource) console.log(`   Kyrgyz words (easy): ${(Array.isArray(kgEasySource) ? kgEasySource : kgEasySource.words || []).length}`);
if (kgMediumSource) console.log(`   Kyrgyz words (medium): ${(Array.isArray(kgMediumSource) ? kgMediumSource : kgMediumSource.words || []).length}`);
if (kgHardSource) console.log(`   Kyrgyz words (hard): ${(Array.isArray(kgHardSource) ? kgHardSource : kgHardSource.words || []).length}`);
