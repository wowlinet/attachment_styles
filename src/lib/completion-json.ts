// Consume whole quoted strings (including escapes) so punctuation inside a
// response cannot be interpreted as a field boundary.
const valueToken = /"(?:[^"\\]|\\.)*"|[}\]]/g;
const nextKey = /^\s*"[a-z_]+"\s*:/;
const prematureCycleEnd = /("inner_conflict"\s*:\s*"(?:[^"\\]|\\.)*")\s*}\s*,\s*("relationship_cycle"\s*:)/;

export function parseCompletionJson(content: string, kind: 'preview' | 'paid', attempt: number): unknown {
  const source = content.trim().replace(/^```(?:json)?\s*([\s\S]*?)\s*```$/i, '$1');
  try {
    return JSON.parse(source);
  } catch (error) {
    const candidate = kind === 'preview' ? source.replace(prematureCycleEnd, '$1,$2') : source;
    const repaired = candidate.replace(valueToken, (value, offset) =>
      nextKey.test(candidate.slice(offset + value.length)) ? value + ',' : value
    );
    // Never log model output or parser messages containing private quiz text.
    const position = error instanceof Error ? error.message.match(/position (\d+)/)?.[1] : undefined;
    const details = { kind, attempt, length: source.length, position: position ? Number(position) : undefined };
    if (repaired !== source) {
      try {
        const parsed = JSON.parse(repaired);
        console.warn('[report] Repaired JSON separators', details);
        return parsed;
      } catch {
        // Do not invent missing fields or close a truncated document.
      }
    }
    console.warn('[report] Invalid completion JSON', details);
    throw new SyntaxError('Invalid completion JSON');
  }
}
