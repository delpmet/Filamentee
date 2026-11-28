const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

function scripts(src) {
  return [...src.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}

test('page has a title and a viewport meta tag', () => {
  assert.match(html, /<title>Filamentee<\/title>/);
  assert.match(html, /<meta name="viewport"/);
});

test('inline scripts parse', () => {
  const blocks = scripts(html);
  assert.ok(blocks.length > 0, 'expected at least one inline script');
  for (const code of blocks) {
    assert.doesNotThrow(() => new Function(code));
  }
});

test('no external script or stylesheet loads', () => {
  assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i);
  assert.doesNotMatch(html, /<link[^>]+href=["']https?:\/\/(?!fonts\.(googleapis|gstatic)\.com)/i);
});

test('embedded logo is a PNG data URI', () => {
  assert.match(html, /data:image\/png;base64,[A-Za-z0-9+/=]{100,}/);
});
