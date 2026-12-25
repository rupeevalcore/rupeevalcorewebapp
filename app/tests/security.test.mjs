import assert from "node:assert/strict";
import test from "node:test";
import { makeLimiter } from "../src/lib/request-safety.ts";
import { hasAcceptedPdfSignature } from "../src/lib/resume-safety.ts";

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
