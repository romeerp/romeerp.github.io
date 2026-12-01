// Figures for the Parameter Golf article.

export const highlight = `<figure class="golf-highlight">
<a href="https://openai.com/index/what-parameter-golf-taught-us/"><img src="/images/openai-caseops-highlight.png" width="1400" height="362" alt="OpenAI's Parameter Golf recap, under 'New modeling and data ideas': submission #1729 by @romeerp introduced the CaseOps tokenizer, lossless capitalization operator tokens with original-byte BPB sidecar accounting. Why it mattered: a creative tokenizer and data-representation idea."></a>
<figcaption>From OpenAI's <a href="https://openai.com/index/what-parameter-golf-taught-us/">Parameter Golf recap</a>.</figcaption></figure>`;

// ---- Phased TTT: before/after timeline ----
const STEP = 74, W = 64, H = 46;
const doc = (x, y, n) => `<g class="g-doc"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="4"/><text x="${x + W / 2}" y="${y + 28}" text-anchor="middle">Doc ${n}</text></g>`
  + `<path class="g-lora" d="M${x + 4} ${y + H + 16}L${x + W - 4} ${y + H + 6}V${y + H + 16}Z"/>`;
const update = (x, y, w, label) => `<g class="g-update"><rect x="${x}" y="${y}" width="${w}" height="88" rx="6"/><text x="${x + w / 2}" y="${y + 30}" text-anchor="middle">train base</text><text x="${x + w / 2}" y="${y + 47}" text-anchor="middle" class="g-small">${label}</text></g>`;

const rowA = 44, rowB = 218;
const before = [1, 2, 3, 4, 5, 6].map((n, i) => doc(20 + i * STEP, rowA, n)).join('');
const xsB = [20, 94, 168, 340, 414, 488];
const after = xsB.map((x, i) => doc(x, rowB, i + 1)).join('');

export const ttt = `<figure class="golf-figure" aria-labelledby="ttt-title">
<figcaption id="ttt-title"><span class="g-kicker">Phased TTT</span><strong>Scored documents also train the base model.</strong></figcaption>
<svg viewBox="0 0 660 340" role="img" aria-labelledby="ttt-svg-title ttt-svg-desc">
<title id="ttt-svg-title">Per-document TTT compared with phased TTT</title>
<desc id="ttt-svg-desc">Top: each document trains its own LoRA adapter, which is reset at the end of the document; the base model never changes. Bottom: the same per-document LoRA, plus a pause after every few documents to train the base model on the already-scored documents. Later documents start from the updated base.</desc>
<defs><marker id="g-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10" fill="none" stroke="currentColor" stroke-width="1.6"/></marker></defs>
<text class="g-row" x="20" y="26">BEFORE · PER-DOCUMENT LoRA ONLY</text>
${before}
<rect class="g-base" x="20" y="${rowA + H + 26}" width="434" height="10" rx="2"/>
<text class="g-legend" x="466" y="${rowA + H + 15}">LoRA, reset after each doc</text>
<text class="g-legend g-base-label" x="466" y="${rowA + H + 35}">base v0, never changes</text>
<path class="g-divider" d="M20 160H650"/>
<text class="g-row" x="20" y="186">PHASED TTT</text>
<path class="g-bracket" d="M20 ${rowB - 6}V${rowB - 11}H232V${rowB - 6}M126 ${rowB - 11}V${rowB - 16}H285V${rowB - 2}" marker-end="url(#g-arrow)"/>
<text class="g-small g-note" x="206" y="${rowB - 21}" text-anchor="middle">scored tokens</text>
<path class="g-bracket" d="M340 ${rowB - 6}V${rowB - 11}H552V${rowB - 6}M446 ${rowB - 11}V${rowB - 16}H609V${rowB - 2}" marker-end="url(#g-arrow)"/>
${after}
${update(242, rowB, 86, 'on docs 1–3')}
${update(566, rowB, 86, 'on docs 4–6')}
<rect class="g-base" x="20" y="${rowB + H + 26}" width="224" height="10" rx="2"/>
<rect class="g-base g-v1" x="328" y="${rowB + H + 26}" width="238" height="10" rx="2"/>
<text class="g-legend g-base-label" x="20" y="${rowB + H + 56}">base v0</text>
<text class="g-legend g-v1-label" x="340" y="${rowB + H + 56}">base v1</text>
<text class="g-legend g-v2-label" x="609" y="${rowB + H + 56}" text-anchor="middle">v2 →</text>
</svg>
<p class="g-foot">Three documents per phase to keep it readable. The first version did one pause after 2,000 documents; the multi-phase version used several shorter phases. Earlier scores never change.</p></figure>`;

// ---- CaseOps: case-sensitive vs CaseOps ----
const tok = (t, op = false) => `<span class="g-tok${op ? ' g-op' : ''}">${t}</span>`;
const row = (word, toks) => `<div class="g-case-row"><span class="g-word">${word}</span><span class="g-arrow" aria-hidden="true">→</span><span class="g-toks">${toks}</span></div>`;

export const caseops = `<figure class="golf-figure" aria-labelledby="caseops-title">
<figcaption id="caseops-title"><span class="g-kicker">CaseOps</span><strong>Capitalization becomes an operator, not a new spelling.</strong></figcaption>
<div class="g-compare">
<div class="g-col"><p class="g-col-title">Case-sensitive tokenizer</p>
${row('apple', tok('apple'))}${row('Apple', tok('Apple'))}${row('APPLE', tok('AP') + tok('PLE'))}
<p class="g-col-foot">Three unrelated token sequences. The model has to learn separately that they mean the same thing.</p></div>
<div class="g-col g-col-new"><p class="g-col-title">CaseOps</p>
${row('apple', tok('apple'))}${row('Apple', tok('TITLE', true) + tok('apple'))}${row('APPLE', tok('ALLCAPS', true) + tok('apple'))}
<p class="g-col-foot">One shared token, plus an operator that works the same way on every word.</p></div>
</div>
<p class="g-foot">Token splits are illustrative; real BPE pieces depend on the vocabulary. Scores are still computed against the original text's bytes, so the operators don't make the metric easier.</p></figure>`;
