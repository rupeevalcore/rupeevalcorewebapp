import assert from 'node:assert/strict';
const base = process.env.WEBSITE_TEST_BASE || 'http://127.0.0.1:3099';
for (const [route, expected] of [
  ['/', 'Financial confidence'], ['/schools','Schools'], ['/colleges','Colleges'],
  ['/corporate-financial-wellness','Financial wellness'], ['/individual-learning','Personal finance'],
  ['/contact','Contact'], ['/about','Shanthi Chitrarasu'], ['/sample-lessons','Spend, save or wait?'],
  ['/ai','AI education'], ['/careers','Careers'], ['/privacy','Optional behavioural analytics'],
  ['/terms','Educational purpose only'], ['/tools/financial-knowledge','Financial Knowledge'],
]) {
  const response = await fetch(base+route);
  assert.equal(response.status,200,route);
  const body = await response.text();
  assert(body.toLowerCase().includes(expected.toLowerCase()),route+' missing expected content: '+expected);
  assert(!body.includes('https://www.clarity.ms/tag/') && !body.includes('https://www.googletagmanager.com/gtag/js'),route+' unexpected tracking');
  console.log('PASS',route);
}
const legacy = {
 '/proposals/school-proposal.pdf':'/downloads/overviews/finance-schools.pdf',
 '/proposals/college-proposal.pdf':'/downloads/overviews/finance-colleges.pdf',
 '/proposals/corporate-proposal.pdf':'/downloads/overviews/finance-corporate.pdf',
 '/AI_for_Schools.pdf':'/downloads/overviews/ai-schools.pdf',
 '/AI_for_Colleges.pdf':'/downloads/overviews/ai-colleges.pdf'
};
for (const [old,dest] of Object.entries(legacy)) {
 const response=await fetch(base+old,{redirect:'manual'});
 assert([301,302,307,308].includes(response.status),old);
 assert.equal(new URL(response.headers.get('location'),base).pathname,dest);
 const pdf=await fetch(base+dest);
 assert.equal(pdf.status,200);
 assert((pdf.headers.get('content-type')||'').startsWith('application/pdf'));
 const b=new Uint8Array(await pdf.arrayBuffer());
 assert.equal(new TextDecoder().decode(b.slice(0,4)),'%PDF');
 console.log('PASS redirect',old);
}
const api=await fetch(base+'/api/enquiry');
assert.equal(api.status,200);
assert.deepEqual(await api.json(),{available:false});
const assessment=await fetch(base+'/api/assessment');
assert.equal(assessment.status,200);
assert.deepEqual(await assessment.json(),{available:false});
assert(assessment.headers.get('cache-control')?.includes('no-store'));
const site=await fetch(base+'/sitemap.xml');
assert.equal(site.status,200);
const xml=await site.text();
assert(xml.includes('/sample-lessons')&&!xml.includes('/privacy')&&!xml.includes('/terms'));
console.log('PASS no-write API fallback, sitemap inclusion/exclusion');

// Marketing journeys: verify real crawlable content, meaningful links and matching breadcrumb schema.
// This only reads pages; it does not submit production enquiry or assessment data.
const marketingRoutes = [
  ['/schools','/blog/financial-literacy-for-school-students','finance-schools'],
  ['/colleges','/blog/how-to-manage-your-first-salary','finance-colleges'],
  ['/corporate-financial-wellness','/blog/what-is-employee-financial-wellness','finance-corporate'],
  ['/individual-learning','/blog/personal-finance-for-young-professionals','finance-individual'],
  ['/ai/schools','/ai/resources','ai-schools'],
  ['/ai/colleges','/ai/resources','ai-schools'],
];
const samples = await (await fetch(base+'/sample-lessons')).text();
for (const [route, guide, sample] of marketingRoutes) {
  const response=await fetch(base+route);
  assert.equal(response.status,200,route);
  const html=await response.text();
  assert(html.includes('Share your requirements') && html.includes('Review your proposal'),route+' missing enquiry steps');
  assert(html.includes('href="'+guide+'"'),route+' missing contextual guide');
  assert(html.includes('href="/sample-lessons#sample-'+sample+'"'),route+' missing matching sample');
  assert(samples.includes('id="sample-'+sample+'"'),route+' sample anchor missing');
  const schemas=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
  const breadcrumb=schemas.find(x=>x['@type']==='BreadcrumbList');
  assert(breadcrumb,route+' missing breadcrumb schema');
  assert.equal(breadcrumb.itemListElement.at(-1).item,'https://www.rupeevalcore.in'+route);
  assert.equal(breadcrumb.itemListElement.length,3);
  assert.equal((await fetch(base+guide)).status,200);
  console.log('PASS marketing journey',route);
}
const home=await(await fetch(base+'/')).text();
assert(home.includes('Request a programme proposal'));
assert(home.includes('href="#programs"'));
assert(home.includes('Browse financial guides'));
assert(home.includes('Rated on Google'));
const contact=await(await fetch(base+'/contact')).text();
assert(contact.includes('A clear scope before you commit.'));
assert(contact.includes('No login required.'));
assert(contact.includes('Please do not enter bank account numbers'));
console.log('PASS homepage and contact conversion cues');

// Search discovery: public buyer-guide route, canonical, visible unique answers,
// sitemap and service structured data. Keep noindex on private/utility routes.
const buyerGuide = await fetch(base+'/financial-literacy');
assert.equal(buyerGuide.status,200);
const buyerHtml = await buyerGuide.text();
assert(buyerHtml.includes('How to choose the best financial literacy programme for your institution'));
assert(!/<meta name="robots" content="[^"]*noindex/i.test(buyerHtml));
assert(buyerHtml.includes('rel="canonical" href="https://www.rupeevalcore.in/financial-literacy"'));
assert(xml.includes('https://www.rupeevalcore.in/financial-literacy'));
assert(home.includes('href="/financial-literacy"'));
for(const [route, question] of [
  ['/schools','Can a principal arrange an annual financial literacy programme?'],
  ['/colleges','Can a college HOD invite a financial literacy guest trainer?'],
  ['/corporate-financial-wellness','What is a three-hour employee financial wellness workshop?'],
]) {
  const html = await (await fetch(base+route)).text();
  assert(html.includes(question),route+' missing buyer-specific answer');
  assert(html.includes('href="/financial-literacy"'),route+' missing buyer guide');
  assert(buyerHtml.includes('href="'+route+'"'),route+' missing audience link');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
  const service=schemas.find(x=>x['@type']==='Service');
  assert.equal(service?.url,'https://www.rupeevalcore.in'+route);
  assert.equal(service?.provider?.['@id'],'https://www.rupeevalcore.in/#organization');
}
const robots = await (await fetch(base+'/robots.txt')).text();
assert(/User-Agent:\s*\*/i.test(robots) && /Allow:\s*\//i.test(robots));
assert(robots.includes('https://www.rupeevalcore.in/sitemap.xml'));
console.log('PASS public buyer guide, contextual answers, schema, sitemap and crawl rules');
