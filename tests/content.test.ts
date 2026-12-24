import assert from 'node:assert/strict';
import { test } from 'node:test';
import { render, siteLinks, scanBlocks } from '../scripts/content-lib.mjs';

test('menu entries are plain text, not escaped HTML', () => {
  const { headings, html } = render("## Newton's law & *friction*\n\n## Newton's law & friction", 'en');
  assert.deepEqual(
    headings.map((h: { text: string }) => h.text),
    ["Newton's law & friction", "Newton's law & friction"],
  );
  assert.notEqual(headings[0].id, headings[1].id);
  assert.match(html, /Newton&#39;s law &amp; <em>friction<\/em>/);
});

test('formulas: inline, display and escaped dollars', () => {
  const { html, mathErrors } = render('Costs \\$5, $v^2$.\n\n$$ E = mc^2 $$', 'en');
  assert.equal(mathErrors.length, 0);
  assert.match(html, /Costs \$5/);
  assert.match(html, /<div class="eq">/);
  assert.doesNotMatch(html, /MATHPH/);
});

test('a Mongolian ending stays attached to its formula', () => {
  assert.match(render('$v$-ээс хамаарна', 'mn').html, /<span class="glue">.*<\/span>-ээс<\/span> хамаарна/);
  assert.doesNotMatch(render('$a = b + c$-ээс', 'mn').html, /glue/); // long ones may still wrap
});

test('a broken formula is reported, not thrown', () => {
  assert.equal(render('$\\frac{1$', 'en').mathErrors.length, 1);
});

test('blocks: labels follow the language; nesting is an error', () => {
  assert.match(render(':::pitfall\nx\n:::', 'mn').html, /Түгээмэл алдаа/);
  assert.equal(scanBlocks(':::check\n:::answer\n:::').errors.length, 1);
});

test('site links are found', () => {
  assert.deepEqual(siteLinks('[a](#/notes/x) and [b](https://e.com) and [c](#/lab)'), ['notes/x', 'lab']);
});
