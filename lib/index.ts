import { AsyncReadStream, AsyncTransform } from "@mojsoski/async-stream";
import { DocumentScanner } from "@silyze/kb";
import { marked } from "marked";
import { TextScannerConfig } from "@silyze/kb-scanner-text";
import HtmlScanner from "@silyze/kb-scanner-html";

export default class MarkdownScanner extends DocumentScanner<string> {
  #htmlScanner: HtmlScanner;

  constructor(config?: TextScannerConfig) {
    super();
    this.#htmlScanner = new HtmlScanner(config);
  }

  scan(input: string): AsyncReadStream<string> {
    return AsyncTransform.from(
      (async () => {
        return this.#htmlScanner.scan(await marked(input));
      })()
    );
  }
}
