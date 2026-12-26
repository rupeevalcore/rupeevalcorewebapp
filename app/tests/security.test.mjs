import assert from "node:assert/strict";
import test from "node:test";
import { makeLimiter, assertRequest, readLimited, readResponseJson, escapeHtml, validEmail, InputError } from "../src/lib/request-safety.ts";
import { hasAcceptedPdfSignature } from "../src/lib/resume-safety.ts";
import { serializeJsonLd } from "../src/lib/json-ld.ts";

const request = (headers={}) => new Request("https://example.test/api", {headers});
test("per-IP limit, separate visitors, and shared cap inside one instance", () => {
  const limiter = makeLimiter(2, 3);
  assert.equal(limiter(request({"x-forwarded-for":"192.0.2.10"})),true);
  assert.equal(limiter(request({"x-forwarded-for":"192.0.2.10"})),true);
  assert.equal(limiter(request({"x-forwarded-for":"192.0.2.10"})),false);
  assert.equal(limiter(request({"x-forwarded-for":"192.0.2.12"})),true);
  assert.equal(limiter(request({"x-forwarded-for":"192.0.2.13"})),false);
});
test("Vercel origin address takes precedence over proxy rewritten address", () => {
  const previous = process.env.VERCEL;
  process.env.VERCEL = "1";
  try {
    const limiter = makeLimiter(1, 5);
    assert.equal(limiter(request({"x-vercel-forwarded-for":"2001:db8::1","x-forwarded-for":"192.0.2.10"})),true);
    assert.equal(limiter(request({"x-vercel-forwarded-for":"2001:db8::1","x-forwarded-for":"192.0.2.11"})),false);
    assert.equal(limiter(request({"x-vercel-forwarded-for":"2001:db8::2","x-forwarded-for":"192.0.2.11"})),true);
  } finally {
    if (previous === undefined) delete process.env.VERCEL;
    else process.env.VERCEL=previous;
  }
});
test("invalid or missing IP headers collapse to a bounded anonymous bucket",()=>{
  const limiter = makeLimiter(1, 5);
  assert.equal(limiter(request({"x-forwarded-for":"not-an-ip"})),true);
  assert.equal(limiter(request({"x-forwarded-for":"another-fake-address"})),false);
  assert.equal(limiter(request()),false);
});
test("local limit allows requests again after its configured window",t=>{
  let now=100;
  t.mock.method(Date,"now",()=>now);
  const limiter=makeLimiter(1,1,1000);
  const client=request({"x-forwarded-for":"192.0.2.21"});
  assert.equal(limiter(client),true);
  assert.equal(limiter(client),false);
  now=1101;
  assert.equal(limiter(client),true);
});
const pdf = body => Buffer.from("%PDF-1.7\n1 0 obj\n"+body+"\nendobj\n%%EOF\n","latin1");
test("signature screening accepts simple form of PDF and rejects non-PDF/trailing bytes",()=>{
  assert.equal(hasAcceptedPdfSignature(pdf("<< /Type /Catalog >>"),"pdf"),true);
  assert.equal(hasAcceptedPdfSignature(pdf("<< /Type /Catalog >>"),"txt"),false);
  assert.equal(hasAcceptedPdfSignature(Buffer.from("not a PDF"),"pdf"),false);
  assert.equal(hasAcceptedPdfSignature(Buffer.concat([pdf("<<>>"),Buffer.from("trailing bytes")]),"pdf"),false);
});
test("screening rejects visible disallowed PDF name objects including encoded forms",()=>{
  for(const name of ["JavaScript","JS","Launch","EmbeddedFile","RichMedia","OpenAction","AA","Encrypt","XFA","SubmitForm","ImportData","GoToR","J#53","Java#53cript"]){
    assert.equal(hasAcceptedPdfSignature(pdf("<< /"+name+" /Example >>"),"pdf"),false,name);
  }
});
test("normal link name remains allowed; this does not establish PDF safety",()=>{
  assert.equal(hasAcceptedPdfSignature(pdf("<< /Type /Catalog /URI /Example >>"),"pdf"),true);
});


test("public POST APIs reject foreign browser origin or unexpected MIME type",()=>{
 const make=(headers)=>new Request("https://www.rupeevalcore.in/api/enquiry",{method:"POST",headers,body:"{}"});
 for(const h of [
   {"origin":"https://example.invalid","content-type":"application/json"},
   {"origin":"null","content-type":"application/json"},
   {"sec-fetch-site":"cross-site","origin":"https://www.rupeevalcore.in","content-type":"application/json"}
 ])assert.throws(()=>assertRequest(make(h),"application/json"), e=>e instanceof InputError&&e.status===403);
 assert.throws(()=>assertRequest(make({"content-type":"text/plain"}),"application/json"),e=>e.status===415);
 assert.doesNotThrow(()=>assertRequest(make({"content-type":"application/json; charset=utf-8","origin":"https://www.rupeevalcore.in","sec-fetch-site":"same-origin"}),"application/json"));
});
test("body and upstream response readers reject oversize and malformed lengths",async()=>{
 const req=new Request("http://localhost/api",{method:"POST",headers:{"Content-Length":"4"},body:"four"});
 await assert.rejects(readLimited(req,3),e=>e.status===413);
 await assert.rejects(readLimited(new Response("four"),3),e=>e.status===413);
 await assert.rejects(readLimited(new Response("abc",{headers:{"Content-Length":"NaN"}}),3),e=>e.status===413);
 const valid=new Response('{"success":true}');
 assert.deepEqual(await readResponseJson(valid,32),{success:true});
 await assert.rejects(readResponseJson(new Response("a".repeat(129)),128),e=>e.status===413);
 await assert.rejects(readResponseJson(new Response("not json"),128),SyntaxError);
});
test("email validation permits normal addresses but rejects URI and header syntax",()=>{
 for(const value of ["qa@example.invalid","qa+test@example.invalid","qa.user@sub.example.invalid","test_123@example.invalid"])assert.equal(validEmail(value),true,value);
 for(const value of ["qa?subject=test@example.invalid","qa%0A@example.invalid","qa#body@example.invalid","qa@example.invalid?x=1","qa,other@example.invalid","qa@example.invalid\r\n","qa..user@example.invalid",".qa@example.invalid","qa.@example.invalid","x@-example.invalid","x@example-.invalid","x@example..invalid","x@invalid","a".repeat(65)+"@example.invalid"])assert.equal(validEmail(value),false,value);
});
test("HTML fragments and schema script text cannot close the surrounding element",()=>{
 const input='</script><img src=x onerror="example"> & quotes';
 const escaped=escapeHtml(input);
 assert(!escaped.includes("<")&&!escaped.includes(">")&&!escaped.includes('"'));
 const schema=serializeJsonLd({name:input+"\u2028\u2029"});
 assert(!schema.includes("<")&&!schema.includes(">")&&!schema.includes("&")&&!schema.includes("\u2028")&&!schema.includes("\u2029"));
 assert.deepEqual(JSON.parse(schema),{name:input+"\u2028\u2029"});
});

test("signed webhook JSON uses identical ASCII bytes in UTF-8 and Latin-1", async () => {
  const {serializeWebhookJson}=await import("../src/lib/webhook-json.ts");
  const {createHmac}=await import("node:crypto");
  const payload={name:"தமிழ் — Money 😀",group:"Assessment — Working Professional",message:"Line\nbackslash \\ quote \" and literal \\u2014",consent:true,contactConsent:false};
  const data=serializeWebhookJson(payload), signed="1234567890123."+data;
  assert.match(data,/\\u2014/);
  assert.match(data,/\\ud83d\\ude00/);
  assert.match(data,/^[\x00-\x7f]+$/);
  assert.deepEqual(JSON.parse(data),payload);
  assert.equal(createHmac("sha256","test-key").update(signed,"utf8").digest("hex"),createHmac("sha256","test-key").update(signed,"latin1").digest("hex"));
  assert.notEqual(createHmac("sha256","test-key").update(JSON.stringify(payload),"utf8").digest("hex"),createHmac("sha256","test-key").update(JSON.stringify(payload),"latin1").digest("hex"));
  const ascii={name:"QA TEST",message:"Line\n \\ quote \"",consent:true};
  assert.equal(serializeWebhookJson(ascii),JSON.stringify(ascii));
});

test("assessment resume receipts are signed, stage-specific, non-identifying and expire", async () => {
  const { issueAssessmentSession, verifyAssessmentSession }=await import("../src/lib/assessment-session.ts");
  const now=1730000000000,secret="synthetic-test-key-not-a-real-secret";
  const ticket=issueAssessmentSession("professional",secret,now);
  assert.equal(verifyAssessmentSession(ticket,secret,now+1000),"professional");
  assert.equal(verifyAssessmentSession(ticket,"different-key",now),null);
  assert.equal(verifyAssessmentSession(ticket.slice(0,-1)+(ticket.endsWith("A")?"B":"A"),secret,now),null);
  assert.equal(verifyAssessmentSession(ticket,secret,now+2*60*60*1000),null);
  assert.equal(verifyAssessmentSession("true",secret,now),null);
  const payload=JSON.parse(Buffer.from(ticket.split(".")[0],"base64url").toString("utf8"));
  assert.equal(payload.length,3);
  assert.equal(payload[0],"professional");
  assert.equal(typeof payload[2],"string");
  assert.notEqual(issueAssessmentSession("professional",secret,now),ticket);
});
