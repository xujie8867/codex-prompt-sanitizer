# codex-prompt-sanitizer

A tiny JavaScript utility to sanitize and normalize LLM prompts.

## Features

- Unicode `NFKC` normalization
- Removes invisible zero-width characters
- Collapses duplicated spaces and excessive blank lines

## Install

```bash
npm i codex-prompt-sanitizer
```

## Usage

```js
const { sanitizePrompt } = require("codex-prompt-sanitizer");
console.log(sanitizePrompt("hello\u200B   world"));
```

## Test

```bash
npm test
```
