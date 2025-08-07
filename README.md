# @silyze/kb-scanner-md

**Markdown implementation of `DocumentScanner<T>` for `@silyze/kb`**, using [`marked`](https://www.npmjs.com/package/marked) to convert Markdown to HTML, then [`HtmlScanner`](https://www.npmjs.com/package/@silyze/kb-scanner-html) to extract visible text and chunk it for AI embedding.

## Features

- Converts Markdown to HTML using `marked`.
- Extracts visible text from the HTML using `HtmlScanner` (`jsdom` + `innerText`).
- Splits text into token-based chunks via `TextScanner`, compatible with OpenAI’s `tiktoken`.
- Fully async via `AsyncReadStream`.

## Installation

```bash
npm install @silyze/kb-scanner-md
```

## Usage

```ts
import MarkdownScanner from "@silyze/kb-scanner-md";

const scanner = new MarkdownScanner();

const md = `
# Hello World
This is a **Markdown** document.
`;

async function run() {
  const chunks = await scanner.scan(md).transform().toArray();
  console.log(chunks);
}

run().then();
```

Output:

```ts
["Hello World\nThis is a Markdown document."];
```

## Configuration

`MarkdownScanner` accepts the same configuration options as [`TextScanner`](https://www.npmjs.com/package/@silyze/kb-scanner-text):

```ts
type MarkdownScannerConfig = TextScannerConfig;
```

Examples:

- `tokensPerPage` – tokens per chunk (default: `512`)
- `overlap` – overlap ratio or count (default: `0.5`)
- `model` – tokenizer model name (default: `"text-embedding-3-small"`)
- `encoding` – text encoding (default: `"utf-8"`)

## How It Works

1. Parses Markdown into HTML via `marked`.
2. Feeds the HTML into `HtmlScanner`.
3. Extracts visible text with `innerText`.
4. Passes text into `TextScanner` for token-based chunking.
5. Returns an `AsyncReadStream<string>` of chunks.

## Example

For:

```md
# Hello

**Bold** and _italic_ text.
```

Output might be:

```ts
["Hello\nBold and italic text."];
```

Longer documents are automatically chunked according to your token configuration.
