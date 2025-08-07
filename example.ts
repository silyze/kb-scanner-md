import MarkdownScanner from "./lib";

const scanner = new MarkdownScanner();

const html = `
# Hello World
This is a **Markdown** document.
`;

async function runScanner() {
  const chunks = await scanner.scan(html).transform().toArray();

  console.log(chunks);
}

runScanner().then();
