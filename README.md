# Typing Genius Content 📝

[![npm version](https://img.shields.io/npm/v/typing-genius-sdk.svg)](https://www.npmjs.com/package/typing-genius-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Open-source typing test content library with quotes and words in multiple languages. Perfect for typing practice applications, speed tests, and educational tools.

## 🌍 Supported Languages

We support a growing list of languages including **English**, **Kyrgyz**, **Russian**, **Kazakh**, and **Uzbek**.
We welcome contributions for **all languages**!

## 📦 Installation

```bash
# npm
npm install typing-genius-sdk

# yarn
yarn add typing-genius-sdk

# pnpm
pnpm add typing-genius-sdk
```

## 🚀 Usage

The library is modular. You can import what you need.

### Basic Usage

```typescript
import { getRandomQuote, getWords } from 'typing-genius-sdk';
import { English } from 'typing-genius-sdk/en';

// Get a random quote
const quote = getRandomQuote(English);

// Get words
const easyWords = getWords(English, 'easy');
```

### Dynamic Import (Recommended)

```typescript
import { getRandomQuote, LanguageContent } from 'typing-genius-sdk';

async function loadContent(langCode: string) {
  const module = await import(`typing-genius-sdk/${langCode}`);
  return module.default || module[Object.keys(module)[0]];
}
```

## 📁 Structure

```
content/
├── _meta.json        # Global metadata
├── en/               # English content
├── kg/               # Kyrgyz content
└── ...               # More languages
```

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📜 License

MIT License - see [LICENSE](LICENSE) for details.
