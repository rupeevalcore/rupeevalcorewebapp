import test from "node:test";
import assert from "node:assert/strict";
import { createHmac, randomUUID } from "node:crypto";
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve } from "node:path";

// Resolve the actual TS route in Node, without starting or accessing production.
const root=fileURLToPath(new URL("../src/",import.meta.url));
registerHooks({resolve(specifier,context,next){
  if(specifier==="next/server")return next("next/server.js",context);
  if(specifier.startsWith("@/"))return next(pathToFileURL(resolve(root,specifier.slice(2)+".ts")).href,context);
  if(specifier.startsWith(".")&&context.parentURL?.endsWith(".ts")&&!specifier.endsWith(".ts")){
    const url=new URL(specifier+".ts",context.parentURL);
    if(existsSync(url))return next(url.href,context);
  }
  return next(specifier,context);
}});

test("assessment session is issued only after a confirmed synthetic Sheet save",async()=>{
  const secret="test-only-key-never-used-in-production-123456";
  Object.assign(process.env,{ENQUIRY_WRITE_ENABLED:"true",ASSESSMENT_WRITE_ENABLED:"true",ENQUIRY_SHEETS_WEBHOOK_URL:"https://script.google.com/macros/s/synthetic_gate_test/exec",ENQUIRY_SHEETS_WEBHOOK_SECRET:secret});
  const realFetch=globalThis.fetch,captured=[];let providerConfirms=true;
  globalThis.fetch=async(url,init)=>{
    assert.equal(new URL(url).hostname,"script.google.com");
    const b=JSON.parse(init.body),payload=JSON.parse(b.data);
    assert.match(b.data,/^[\x00-\x7f]+$/);
    assert.equal(b.signature,createHmac("sha256",secret).update(b.timestamp+"."+b.data).digest("hex"));
    captured.push(payload);
    return Response.json({success:providerConfirms,reference:providerConfirms?payload.reference:null});
  };
  try{
    const route=await import("../src/app/api/assessment/route.ts");
    const url="http://localhost/api/assessment";
    const base={stage:"professional",name:"QA TEST தமிழ்",email:"qa@example.com",phone:"",respondentRole:"adult",adultConfirmed:true,consent:true,contactConsent:false,website_url:""};
    const post=async(overrides={})=>{
      const p={...base,reference:randomUUID(),...overrides};
      const response=await route.POST(new Request(url,{method:"POST",headers:{Origin:"http://localhost","Content-Type":"application/json"},body:JSON.stringify(p)}));
      return {status:response.status,data:await response.json(),reference:p.reference};
    };
    const resume=async(ticket)=> (await route.GET(new Request(url,{headers:ticket?{"X-Assessment-Session":ticket}:{}}))).json();
    assert.deepEqual(await resume(),{available:true});
    assert.deepEqual(await resume("forged.ticket"),{available:true,registrationStage:null});
    const child=await post({stage:"school",respondentRole:"adult"});
    assert.equal(child.status,400);assert.equal(child.data.sessionTicket,undefined);
    const noConsent=await post({consent:false});
    assert.equal(noConsent.status,400);assert.equal(noConsent.data.sessionTicket,undefined);
    const noDetails=await post({email:"",phone:""});
    assert.equal(noDetails.status,400);assert.equal(noDetails.data.sessionTicket,undefined);
    assert.equal(captured.length,0);
    providerConfirms=false;
    const fail=await post();assert.equal(fail.status,502);assert.equal(fail.data.sessionTicket,undefined);
    providerConfirms=true;
    const adult=await post();assert.equal(adult.status,200);assert.equal(adult.data.reference,adult.reference);
    assert.equal((await resume(adult.data.sessionTicket)).registrationStage,"professional");
    assert.equal(captured.at(-1).name,base.name);assert.equal(captured.at(-1).contactConsent,false);
    const guardian=await post({stage:"school",respondentRole:"guardian"});assert.equal(guardian.status,200);
    assert.equal((await resume(guardian.data.sessionTicket)).registrationStage,"school");
    const p=captured.at(-1);assert.equal(p.respondentRole,"guardian");assert.equal(p.group,"Assessment — School Student");
    assert.equal(p.answers,undefined);assert.equal(p.score,undefined);
    process.env.ASSESSMENT_WRITE_ENABLED="false";
    const unavailable=await post();assert.equal(unavailable.status,503);assert.equal(unavailable.data.sessionTicket,undefined);
    assert.deepEqual(await resume(adult.data.sessionTicket),{available:false,registrationStage:null});
    assert.equal(captured.length,3); // only the synthetic failed provider and two valid saves
  }finally{globalThis.fetch=realFetch;}
});
