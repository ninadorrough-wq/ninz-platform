// No network or deployment. Produces only the existing published website.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { renderPublicGuide } = require('./render-navigator-staged.cjs');
// Explicit publication flags override the legacy resource launch status.
function isActive(record) {
  return record.active !== false && record.is_active !== false &&
    !['draft', 'unpublished', 'inactive', 'archived', 'retired', 'pending_approved_copy'].includes(record.status) &&
    [record.publication_status, record.content_status].every(s => s == null || s === 'published');
}
function uniqueRecords(records, keys) {
  const seen = new Set();
  return records.filter(record => {
    const identities = keys.map(k => record[k]).filter(Boolean).map(v => String(v).trim().toLowerCase().replace(/\/$/, ''));
    if (!identities.length || identities.some(v => seen.has(v))) return false;
    identities.forEach(v => seen.add(v));
    return true;
  });
}
function calculateLibraryStats(library, resourceData, pageExists) {
  const faqs = uniqueRecords(library.faqs.filter(f => f.content_status === 'published' && isActive(f)), ['faq_id', 'canonical_url', 'slug', 'question']);
  const categories = uniqueRecords(library.categories.filter(c => c.publicly_visible === true && isActive(c) && faqs.some(f => f.category_slug === c.slug)), ['slug', 'name']);
  const resources = uniqueRecords(resourceData.resources.filter(r => isActive(r) && r.public_url && (
    r.publication_status === 'published' || r.content_status === 'published' || r.status === 'published' ||
    // Existing launch records predate publication_status; require an actual public page.
    (r.publication_status == null && r.content_status == null && r.status === 'approved_for_initial_launch' && pageExists(r.public_url))
  )), ['resource_id', 'slug', 'public_url', 'title']);
  return { faqs: faqs.length, categories: categories.length, resources: resources.length };
}
function buildPublic(sourceRoot, outputRoot) {
  sourceRoot = path.resolve(sourceRoot);
  outputRoot = path.resolve(outputRoot);
  if (outputRoot === sourceRoot || sourceRoot.startsWith(outputRoot + path.sep)) throw new Error('Publish output must not contain or replace the repository.');
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(sourceRoot, 'assets/business-registration-data.js'), 'utf8'), context);
  const data = context.window.NINZ_BUSINESS_REGISTRATION;
  const publicStates = data.states.filter(s => s.publication_status === 'published');
  for (const s of publicStates) {
    if (!/^[a-z]+(?:-[a-z]+)*$/.test(s.slug) || s.public_url !== `/business-registration/${s.slug}/`) throw new Error('Invalid published state route.');
    if (!s.sections && !fs.existsSync(path.join(sourceRoot, 'business-registration', s.slug, 'index.html'))) throw new Error(`Published guide missing: ${s.slug}`);
  }
  fs.rmSync(outputRoot, { recursive: true, force: true });
  fs.mkdirSync(outputRoot, { recursive: true });
  for (const item of fs.readdirSync(sourceRoot, { withFileTypes: true })) {
    if (item.isFile() && (item.name.endsWith('.html') || ['robots.txt', 'sitemap.xml', '_headers', '_redirects'].includes(item.name))) {
      fs.copyFileSync(path.join(sourceRoot, item.name), path.join(outputRoot, item.name));
    }
  }
  for (const folder of ['assets', 'faq', 'resources', 'learning-center']) {
    if (fs.existsSync(path.join(sourceRoot, folder))) fs.cpSync(path.join(sourceRoot, folder), path.join(outputRoot, folder), { recursive: true });
  }
  const libraryContext = { window: {} };
  for (const file of ['faq-library-data.js', 'free-resources-data.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(sourceRoot, 'assets', file), 'utf8'), libraryContext);
  }
  const stats = calculateLibraryStats(libraryContext.window.NINZ_FAQ_LIBRARY, libraryContext.window.NINZ_FREE_RESOURCES,
    url => fs.existsSync(path.join(outputRoot, url.replace(/^\//, ''), 'index.html')));
  const homepagePath = path.join(outputRoot, 'index.html');
  let homepage = fs.readFileSync(homepagePath, 'utf8');
  for (const [key, value] of Object.entries(stats)) {
    const token = `{{NINZ_${key.toUpperCase()}}}`;
    if (!homepage.includes(token)) throw new Error(`Missing homepage statistics placeholder: ${key}`);
    homepage = homepage.split(token).join(String(value));
  }
  fs.writeFileSync(homepagePath, homepage);
  const navigator = path.join(outputRoot, 'business-registration');
  fs.mkdirSync(navigator);
  fs.copyFileSync(path.join(sourceRoot, 'business-registration/index.html'), path.join(navigator, 'index.html'));
  for (const state of publicStates) {
    const destination = path.join(navigator, state.slug);
    if (state.sections) {
      fs.mkdirSync(destination);
      fs.writeFileSync(path.join(destination, 'index.html'), renderPublicGuide(state, data.federal_modules[state.ein_module]));
    } else {
      fs.cpSync(path.join(sourceRoot, 'business-registration', state.slug), destination, { recursive: true });
    }
  }
  // Keep the Navigator browser contract while excluding internal review records.
  data.states = data.states.map(s => s.state_code === 'OK' ? s : ({
    state: s.state, state_code: s.state_code, slug: s.slug,
    publication_status: s.publication_status, public_url: s.public_url, availability: s.availability
  }));
  fs.writeFileSync(path.join(outputRoot, 'assets/business-registration-data.js'), `(function () { "use strict"; window.NINZ_BUSINESS_REGISTRATION = ${JSON.stringify(data, null, 2)}; }());\n`);
  return outputRoot;
}
module.exports = { buildPublic, calculateLibraryStats };
if (require.main === module) console.log(`Public artifact prepared at ${buildPublic(path.resolve(__dirname, '..'), path.resolve(__dirname, '../dist'))}; no deployment performed.`);
