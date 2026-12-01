const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { renderPublicGuide } = require('../scripts/render-navigator-staged.cjs');
const root = path.resolve(__dirname, '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/business-registration-data.js'), 'utf8'), context);
const { states, federal_modules } = context.window.NINZ_BUSINESS_REGISTRATION;

test('all states expose a unique published guide in the directory and sitemap', () => {
  const directory = fs.readFileSync(path.join(root, 'business-registration/index.html'), 'utf8');
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  assert.equal(states.length, 50);
  assert.equal(new Set(states.map(state => state.public_url)).size, 50);
  for (const state of states) {
    assert.equal(state.publication_status, 'published', state.state);
    assert.ok(directory.includes('href="' + state.public_url + '"'), state.state);
    assert.ok(sitemap.includes('<loc>https://ninz.me' + state.public_url + '</loc>'), state.state);
  }
});

test('official-resource guides retain citations, shared EIN guidance, public metadata and confirmation limits', () => {
  for (const state of states.filter(state => state.availability === 'Official Resources Available')) {
    const page = renderPublicGuide(state, federal_modules.ein);
    assert.ok(page.includes(federal_modules.ein.guidance_url));
    assert.ok(page.includes('rel="canonical" href="https://ninz.me' + state.public_url + '"'));
    assert.ok(!page.includes('noindex'));
    assert.ok(state.limits && state.last_verified && state.sections.length);
    for (const section of state.sections) assert.ok(state.official_sources[section.source]?.url, state.state);
  }
});
