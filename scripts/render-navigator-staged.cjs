// Generates review-only pages. This command never changes public routes or status.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const cohort = ['TX', 'KS', 'AR', 'MO', 'CO', 'NM', 'LA', 'NE', 'IA', 'MS'];
const portalReviewNotes = {
  TX: 'TWC presents an access challenge in automated review. Its public registration rule and destination are sourced; confirm an account-only step if the selected employer category requires it.',
  KS: 'KDOL employer-account and workers-compensation pages block automated review. Confirm their current instructions and destinations directly with KDOL.',
  MO: 'The SOS reporting entry point requires account interaction. Confirm the report type and any biennial election for the actual entity in the filing flow.',
  CO: 'MyBizColorado and CDLE employer paths require direct review. Confirm the tax, UI, FAMLI and new-hire destinations for the actual employer category.',
  NM: 'The SOS filing guide identifies the Enterprise Forms > Business > entity type path and registered-agent acceptance upload. The public form descriptions show $50 domestic and $100 foreign LLC filing fees; confirm any recurring report or LLC trade-name filing applicable to the selected entity. The linked fictitious-name resolution is corporation-specific.',
  LA: 'GeauxBiz and LaTAP require interactive account review; the SOS name search uses a challenge. Confirm the applicable forms and filing path without relying on URL availability alone.',
  NE: 'The SOS lists the LLC and trade-name forms and document eDelivery destination. A public entity search does not determine name availability; request an SOS written check. NEworks is the DOL UI-tax route.',
  IA: 'Fast Track Filing, GovConnectIowa and myIowaUI require account interaction. Confirm the entity-specific filing and tax or UI paths in those systems.',
  MS: 'The SOS explains its account filing menu and publishes the fee schedule. Current section 71-3-5 text confirms the general coverage rule and statutory categories; determine their applicability to the proposed operation and confirm current fictitious-name treatment separately.'
};
const formattedDate = value => new Date(`${value}T12:00:00Z`).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' });
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
function readData() {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/business-registration-data.js'), 'utf8'), context);
  return context.window.NINZ_BUSINESS_REGISTRATION;
}
function evidence(claim) {
  return `<p${claim.status === 'VERIFIED' ? '' : ' class="guide-note"'}>${claim.status === 'VERIFIED' ? '' : '<strong>Research required:</strong> '}${escape(claim.text)} <small>${claim.source_ids.map(id => `<a href="#source-${escape(id)}">${escape(id)}</a>`).join(', ')}</small></p>`;
}
function destination(section) {
  return section.requirements.map(evidence).join('\n') + `<div class="official-actions"><a class="official-action" href="${escape(section.url)}">${escape(section.name)}</a></div>`;
}
function step(number, category, title, content) {
  return `<section class="guide-step" aria-labelledby="step-${number}-heading"><div class="guide-step-number" aria-hidden="true">${String(number).padStart(2, '0')}</div><div><p class="eyebrow">${category}</p><h2 id="step-${number}-heading">${escape(title)}</h2>${content}</div></section>`;
}
function renderOfficialSections(state, federalContent) {
  const sections = state.sections.map((section, i) => {
    const source = state.official_sources[section.source];
    if (!source || !section.text.trim()) throw new Error("Missing section evidence for " + state.state_code);
    return step(i === 0 ? 1 : i + 2, escape(state.state), section.title,
      '<p>' + escape(section.text) + '</p><div class="official-actions"><a class="official-action" href="' +
      escape(source.url) + '">' + escape(source.title) + '</a></div>');
  });
  sections.splice(1, 0, step(2, 'Federal EIN', 'Check whether you need an EIN', federalContent));
  return sections.join('\n');
}
function renderGuide(state, federal, { publicGuide = false } = {}) {
  if (publicGuide) {
    if (state.publication_status !== 'published' || state.public_url !== `/business-registration/${state.slug}/`) throw new Error('A public guide requires an activated state route.');
    if (!state.sections) for (const field of ['filing_authority', 'official_business_portal', 'name_search', 'state_registration', 'tax_authority', 'tax_registration', 'licenses_permits', 'employer_registration', 'unemployment_insurance', 'workers_compensation', 'ongoing_reporting', 'registered_agent', 'trade_name']) {
      if (state[field].requirements.some(claim => claim.status !== 'VERIFIED')) throw new Error(`Unreviewed public claim: ${state.state_code} ${field}`);
    }
  } else if (state.publication_status !== 'coming_soon' || state.public_url) {
    throw new Error('Only unpublished Coming Soon records may be rendered as review drafts.');
  }
  const name = escape(state.state);
  const title = `How to Register a Business in ${state.state}`;
  const description = publicGuide
    ? `Follow a plain-language ${state.state} business-registration sequence and reach official formation, tax, licensing and employer destinations.`
    : `Review draft of ${state.state} formation, name, tax, license, employer and reporting guidance. This guide is not activated.`;
  const baseline = fs.readFileSync(path.join(root, 'business-registration/oklahoma/index.html'), 'utf8');
  const header = baseline.match(/<header class="site-header">[\s\S]*?<\/header>/)[0];
  const footer = baseline.match(/<footer[\s\S]*?<\/footer>/)[0];
  const federalContent = federal.paragraphs.map(p => `<p>${escape(p)} <small><a href="#source-IRS-EIN-002">IRS-EIN-002</a></small></p>`).join('\n') +
    `<div class="official-actions"><a class="official-action" href="${escape(federal.guidance_url)}">Review IRS EIN guidance</a><a class="official-action" href="${escape(federal.application_url)}">Use the free IRS EIN application</a></div>` +
    (state.ein_sequencing ? evidence(state.ein_sequencing) : '');
  const sources = [...state.official_sources, ...federal.official_sources];
  const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, dateModified: state.last_verified, isPartOf: { '@type': 'WebSite', name: 'NINZ', url: 'https://ninz.me' }, publisher: { '@type': 'Organization', name: 'NINZ', url: 'https://ninz.me' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ninz.me/' },
      { '@type': 'ListItem', position: 2, name: 'Business Registration Navigator', item: 'https://ninz.me/business-registration/' },
      { '@type': 'ListItem', position: 3, name: state.state }
    ] }
  ];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${publicGuide ? `<link rel="canonical" href="https://ninz.me${escape(state.public_url)}">` : '<meta name="robots" content="noindex, nofollow">'}
  <title>${publicGuide ? '' : 'Staged review: '}${escape(title)} | NINZ</title>
  <meta name="description" content="${escape(description)}">
  <meta property="og:title" content="${publicGuide ? '' : 'Staged review: '}${escape(title)} | NINZ">
  <meta property="og:description" content="${escape(description)}">
  ${publicGuide ? `<meta property="og:url" content="https://ninz.me${escape(state.public_url)}">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://ninz.me/assets/ninz-social-share.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${publicGuide ? '' : 'Staged review: '}${escape(title)} | NINZ">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="https://ninz.me/assets/ninz-social-share.png">
  ${publicGuide ? `<!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-JMPNGSTEBZ"></script>
  <script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-JMPNGSTEBZ');</script>` : ''}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css?v=20260914a">
  <link rel="stylesheet" href="/assets/business-registration.css?v=20260828a">
  <script src="/assets/theme-init.js?v=20260828a"></script>
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>
</head>
<body class="business-registration-page">
  <a class="skip-link" href="#main">Skip to content</a>
  ${header}
  <main id="main">
    <section class="navigator-hero">
      <nav class="eyebrow" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/business-registration/">Business Registration Navigator</a> / ${name}</nav>
      <p class="eyebrow navigator-feature-eyebrow">NINZ BUSINESS REGISTRATION NAVIGATOR</p>
      <h1>${escape(title)}</h1>
      <p class="subheadline">${publicGuide ? `Follow the official ${name} starting points, then confirm the filings and obligations that apply to your business.` : '<strong>Staged review draft. Public status: Coming Soon.</strong> This page has not been activated.'}</p>
      <div class="verification-line"><span><strong>Evidence reviewed:</strong> ${escape(formattedDate(state.last_verified))}</span><span><strong>Next scheduled review:</strong> ${escape(formattedDate(state.next_scheduled_review))}</span></div>
    </section>
    <section class="navigator-shell guide-intro-grid" aria-labelledby="guide-start-heading">
      <div><h2 id="guide-start-heading">Start with the sequence, then verify what applies.</h2>
      <p>Structure, activities, employees and location determine the registrations that apply. Complete the applicable actions with the responsible agency.</p>
      ${state.sections ? '<p><strong>Official Resources Available</strong></p><p>' + escape(state.limits) + '</p>' : destination(state.official_business_portal)}</div>
      <aside class="guide-summary" aria-labelledby="guide-summary-heading"><h2 id="guide-summary-heading">Before you begin</h2><ol><li>Clarify ownership and structure.</li><li>Gather the proposed name and address.</li><li>Identify activities and operating locations.</li><li>Know whether you expect to hire employees.</li><li>Keep filing and registration confirmations.</li></ol></aside>
    </section>
    <div class="registration-guide">
      ${state.sections ? renderOfficialSections(state, federalContent) : `
      ${step(1, 'Structure', 'Understand your business structure', destination(state.filing_authority))}
      ${step(2, 'Name', 'Search the proposed business name', destination(state.name_search))}
      ${step(3, 'State Filing', `Complete the applicable ${state.state} filing`, destination(state.state_registration))}
      ${step(4, 'Federal EIN', 'Use the shared IRS EIN guidance', federalContent)}
      ${step(5, 'State Taxes', `Determine ${state.state} tax-registration needs`, destination(state.tax_authority) + destination(state.tax_registration))}
      ${step(6, 'Licenses and Permits', 'Check state and local licenses and permits', destination(state.licenses_permits) + `<p class="guide-note">${escape(state.local_requirements_note)}</p>`)}
      ${step(7, 'Employers', 'Complete applicable employer registrations and coverage', destination(state.employer_registration) + '<h3>Unemployment insurance</h3>' + destination(state.unemployment_insurance) + '<h3>Workers compensation</h3>' + destination(state.workers_compensation))}
      ${step(8, 'Registered Agent', 'Confirm registered-agent requirements', destination(state.registered_agent))}
      ${step(9, 'Trade Name', 'Check trade, fictitious or assumed names', destination(state.trade_name))}
      ${step(10, 'Ongoing Requirements', `Track ongoing ${state.state} requirements`, destination(state.ongoing_reporting) + '<p class="guide-note">Record the applicable deadlines, agency accounts, responsible person and official sources. Review current instructions before filing.</p>')}
      ${step(11, 'Final Review', 'Questions to verify before operating', '<ul><li>Has the correct formation or foreign-authority filing been completed?</li><li>Which tax accounts, professional or activity licenses and local permits apply?</li><li>Are employer registration, reporting and coverage ready?</li><li>Which entity-specific reports and renewals need calendar reminders?</li></ul>' + (publicGuide ? '' : (portalReviewNotes[state.state_code] ? `<p class="guide-note"><strong>Portal review note:</strong> ${escape(portalReviewNotes[state.state_code])}</p>` : '') + '<h3>Activation blockers for this review draft</h3><ul>' + state.unresolved_items.map(x => `<li>${escape(x)}</li>`).join('') + '</ul>'))}
      `}
      ${state.sections ? step(state.sections.length + 2, 'Before filing', 'Confirm the details for your business', '<p>Check the proposed name and any trade name, registered agent or office, state tax accounts, and reporting or renewal dates for your entity. Before hiring, confirm withholding, unemployment insurance and workers’ compensation with the responsible agencies. Ask the city or county about zoning and activity permits for each location.</p><p>Additional details may depend on your specific business circumstances. Visit the official agency website to confirm applicable requirements before proceeding.</p><a class="official-action" href="' + escape(state.official_sources[0].url) + '">' + escape(state.official_sources[0].title) + '</a>') : ''}
      ${step(state.sections ? state.sections.length + 3 : 12, 'Educational Notice', 'Verify current requirements with the responsible agency', `<p>This is general educational navigation, not legal, tax, accounting, employment or licensing advice. NINZ does not submit government applications and is not affiliated with ${name}, the IRS or other government agencies.</p><p>Confirm current forms, deadlines, fees and exceptions directly with the responsible agency. A verified general rule does not establish that it applies to every business.</p>${publicGuide ? '' : '<p><strong>Review status:</strong> unresolved research and link checks are listed above. Publication remains Coming Soon.</p>'}`)}
      <section class="source-register" aria-labelledby="official-sources-heading"><h2 id="official-sources-heading">Official sources and evidence</h2><ul>${sources.map(s => `<li id="source-${escape(s.source_id)}"><a href="${escape(s.url)}">${escape(s.title)}</a> (${escape(s.authority)}). <strong>${escape(s.source_id)}</strong>. Checked ${escape(s.last_checked)}.${publicGuide ? '' : ` Evidence: ${escape(s.evidence_method)}. Link: ${escape(s.link_status || 'unchecked')}.${s.evidence_note ? ' ' + escape(s.evidence_note) : ''}`}</li>`).join('\n')}</ul></section>
    </div>
  </main>
  ${footer}
  <script src="/assets/main.js?v=20260828a"></script>
</body>
</html>
`.replace(/^ +$/gm, '');
}
function renderAll() {
  const data = readData();
  for (const state of data.states.filter(s => cohort.includes(s.state_code))) {
    const folder = path.join(root, 'staging/business-registration', state.slug);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'index.html'), renderGuide(state, data.federal_modules[state.ein_module]));
  }
  console.log('Generated ten review-only guides under staging/business-registration/.');
}
function renderPublicGuide(state, federal) { return renderGuide(state, federal, { publicGuide: true }); }
module.exports = { renderGuide, renderPublicGuide, renderAll };
if (require.main === module) renderAll();
