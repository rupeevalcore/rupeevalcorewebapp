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
