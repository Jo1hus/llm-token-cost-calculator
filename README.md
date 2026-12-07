# LLM Token Cost Calculator

Estimate LLM request cost using your own token counts and provider rates.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Calculate cost** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Fill in token counts and prices per million tokens in a single currency. Cached input is part of the total input count. Multiply the per-request estimate by a request count. The sample rates are fictional and the calculation excludes fees, taxes, and tiered rates.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

## License

MIT. See [LICENSE](LICENSE).
