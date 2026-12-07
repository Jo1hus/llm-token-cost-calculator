export const sample = {
  input: '{\n  "inputTokens": 6200,\n  "cachedInputTokens": 2000,\n  "outputTokens": 850,\n  "inputPerMillion": 2,\n  "cachedInputPerMillion": 0.2,\n  "outputPerMillion": 8,\n  "requests": 500\n}',
};
export const extension = 'json';

export function run(input) {
  const data = JSON.parse(input);
  if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error('Enter a JSON object.');
  const { inputTokens, cachedInputTokens = 0, outputTokens, inputPerMillion, cachedInputPerMillion = inputPerMillion,
    outputPerMillion, requests = 1 } = data;
  if (![inputTokens, cachedInputTokens, outputTokens, requests].every((n) => Number.isSafeInteger(n) && n >= 0)
      || requests < 1 || cachedInputTokens > inputTokens) {
    throw new Error('Use nonnegative integer token counts, at least one request, and cached input no greater than total input.');
  }
  if (![inputPerMillion, cachedInputPerMillion, outputPerMillion].every((n) => Number.isFinite(n) && n >= 0)) {
    throw new Error('Provide nonnegative numeric prices per million tokens.');
  }
  const inputCost = ((inputTokens - cachedInputTokens) / 1e6) * inputPerMillion;
  const cacheCost = (cachedInputTokens / 1e6) * cachedInputPerMillion;
  const outputCost = (outputTokens / 1e6) * outputPerMillion;
  const perRequest = inputCost + cacheCost + outputCost;
  const total = perRequest * requests;
  if (!Number.isFinite(total)) throw new Error('The estimated cost exceeds the numeric range.');
  return JSON.stringify({ requests, inputCost, cacheCost, outputCost, perRequest, total }, null, 2) + '\n';
}
