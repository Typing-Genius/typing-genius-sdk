/**
 * Content Validation Script
 * 
 * Validates all content files for proper format and structure.
 * Run with: npm run validate
 */

const fs = require('fs');
const path = require('path');

const CONTENT_DIR = path.join(__dirname, '../content');

let hasErrors = false;
let totalQuotes = 0;
let totalWords = 0;

function error(file, message) {
    console.error(`❌ ${path.relative(CONTENT_DIR, file)}: ${message}`);
    hasErrors = true;
}

function success(file, message) {
    console.log(`✓ ${path.relative(CONTENT_DIR, file)}: ${message}`);
}

function validateQuotes(filePath) {
    try {
        const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        if (!Array.isArray(content)) {
            error(filePath, 'Quotes must be an array');
            return;
        }

        const seen = new Set();
        let duplicates = 0;

        for (let i = 0; i < content.length; i++) {
            const quote = content[i];

            if (typeof quote !== 'object') {
                error(filePath, `Quote at index ${i} is not an object`);
                continue;
            }

            if (!quote.text || typeof quote.text !== 'string') {
                error(filePath, `Quote at index ${i} missing or invalid 'text' field`);
                continue;
            }

            if (quote.text.length < 10) {
                error(filePath, `Quote at index ${i} is too short (min 10 chars)`);
            }

            if (quote.text.length > 2000) {
                console.warn(`⚠️  ${path.relative(CONTENT_DIR, filePath)}: Quote at index ${i} is very long (${quote.text.length} chars)`);
            }

            // Check for duplicates
            if (seen.has(quote.text.toLowerCase())) {
                duplicates++;
            } else {
                seen.add(quote.text.toLowerCase());
            }
        }

        totalQuotes += content.length;

        if (duplicates > 0) {
            console.warn(`⚠️  ${path.relative(CONTENT_DIR, filePath)}: ${duplicates} duplicate quotes found`);
        }

        success(filePath, `${content.length} quotes validated`);
    } catch (e) {
        error(filePath, `JSON parse error: ${e.message}`);
    }
}

function validateWords(filePath) {
    try {
        const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        if (typeof content !== 'object') {
            error(filePath, 'Word list must be an object');
            return;
        }

        if (!content.words || !Array.isArray(content.words)) {
            error(filePath, "Missing or invalid 'words' array");
            return;
        }

        if (!content.language || typeof content.language !== 'string') {
            error(filePath, "Missing or invalid 'language' field");
        }

        const seen = new Set();
        let duplicates = 0;
        let invalidWords = 0;

        for (let i = 0; i < content.words.length; i++) {
            const word = content.words[i];

            if (typeof word !== 'string') {
                error(filePath, `Word at index ${i} is not a string`);
                invalidWords++;
                continue;
            }

            if (word.length === 0) {
                error(filePath, `Empty word at index ${i}`);
                invalidWords++;
                continue;
            }

            // Check for duplicates
            const lowerWord = word.toLowerCase();
            if (seen.has(lowerWord)) {
                duplicates++;
            } else {
                seen.add(lowerWord);
            }
        }

        totalWords += content.words.length;

        if (duplicates > 0) {
            console.warn(`⚠️  ${path.relative(CONTENT_DIR, filePath)}: ${duplicates} duplicate words found`);
        }

        success(filePath, `${content.words.length} words validated`);
    } catch (e) {
        error(filePath, `JSON parse error: ${e.message}`);
    }
}

function validateMeta(filePath) {
    try {
        const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        if (!content.code || typeof content.code !== 'string') {
            error(filePath, "Missing or invalid 'code' field");
        }

        if (!content.name || typeof content.name !== 'string') {
            error(filePath, "Missing or invalid 'name' field");
        }

        success(filePath, 'Metadata validated');
    } catch (e) {
        error(filePath, `JSON parse error: ${e.message}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);

    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);

        if (stat.isDirectory()) {
            walkDir(filePath);
        } else if (file.endsWith('.json')) {
            if (file === '_meta.json') {
                validateMeta(filePath);
            } else if (file === 'quotes.json') {
                validateQuotes(filePath);
            } else if (file.includes('letter') || ['easy.json', 'medium.json', 'hard.json'].includes(file)) {
                validateWords(filePath);
            }
        }
    }
}

console.log('🔍 Validating content files...\n');

walkDir(CONTENT_DIR);



if (hasErrors) {
    console.log('\n❌ Validation failed with errors');
    process.exit(1);
} else {
    console.log('\n✅ All content validated successfully!');
    process.exit(0);
}
