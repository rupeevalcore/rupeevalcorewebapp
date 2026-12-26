import { NextResponse } from "next/server";
import { serializeWebhookJson } from "@/lib/webhook-json";
import { createHmac } from "node:crypto";
import { assertRequest, readLimited, readResponseJson, makeLimiter, InputError, validEmail } from "@/lib/request-safety";

export const runtime = "nodejs";
const MAX_BODY_BYTES = 12000;
const allowed = makeLimiter(8,120);

export async function GET() {
 const url=process.env.ENQUIRY_SHEETS_WEBHOOK_URL,secret=process.env.ENQUIRY_SHEETS_WEBHOOK_SECRET;
 let available=false;
 try {const endpoint=new URL(url||"");available=process.env.ENQUIRY_WRITE_ENABLED==="true"&&!!secret&&secret.length>=32&&endpoint.protocol==="https:"&&endpoint.hostname==="script.google.com"&&!endpoint.username&&!endpoint.password&&(!endpoint.port||endpoint.port==="443")&&/^\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(endpoint.pathname)&&!endpoint.search&&!endpoint.hash;}catch{}
 return NextResponse.json({available},{headers:{"Cache-Control":"no-store"}});
}
export async function POST(request: Request) {
  const fail = (error: string, status: number) => NextResponse.json({success:false,error},{status,...(status===429?{headers:{"Retry-After":"600","Cache-Control":"no-store"}}:{})});
  try {
    assertRequest(request,"application/json");
    if(!allowed(request)) return fail("Please wait a few minutes before submitting another enquiry.",429);
    const raw=new TextDecoder("utf-8",{fatal:true}).decode(await readLimited(request,MAX_BODY_BYTES));
    const incoming=JSON.parse(raw);
    if(!incoming || typeof incoming !== "object" || Array.isArray(incoming)) return fail("Invalid request.",400);
    const string=(key:string,max:number)=>{const value=incoming[key];if(value===undefined||value===null)return "";if(typeof value!=="string"||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value))throw new InputError(400,"Invalid field value.");return value.trim();};
    const audience=string("audience",20), interest=string("interest",30);
    if(!["school","college","corporate","individual"].includes(audience)) return fail("Please select an audience.",400);
    if(!["financial-literacy","ai"].includes(interest) || (interest==="ai" && !["school","college"].includes(audience))) return fail("Please choose a valid programme.",400);
    const name=string("name",100), email=string("email",254), phone=string("phone",25), organization=string("organization",180);
    if(name.length<2 || (audience!=="individual" && !organization)) return fail("Please enter the required details.",400);
    if(!email && !phone) return fail("Provide at least one contact method.",400);
    if(email && !validEmail(email)) return fail("Enter a valid email.",400);
    if(phone && !/^[+\d()\s.-]{7,25}$/.test(phone)) return fail("Enter a valid phone number.",400);
    if(phone && !/^\d{7,15}$/.test(phone.replace(/\D/g,""))) return fail("Enter a valid phone number.",400);
    if(incoming.consent!==true) return fail("Please confirm your consent.",400);
    const reference=string("reference",36);
    if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(reference)) return fail("Invalid enquiry reference.",400);
    if(string("website_url",200)) return NextResponse.json({success:true,reference});
    const participants=string("participants",6);
    if(participants && (!/^\d+$/.test(participants) || Number(participants)<1 || Number(participants)>100000)) return fail("Enter a valid participant count.",400);
    const payload={audience,interest,name,email,phone,organization,participants,group:string("group",100),city:string("city",100),format:string("format",40),timeline:string("timeline",40),designation:string("designation",100),message:string("message",1500),consent:true,reference,source:"Website enquiry"};
    const endpoint=process.env.ENQUIRY_SHEETS_WEBHOOK_URL, secret=process.env.ENQUIRY_SHEETS_WEBHOOK_SECRET;
    // Preview and unconfigured deployments never pretend to capture production leads.
    if(!endpoint || !secret || secret.length<32 || process.env.ENQUIRY_WRITE_ENABLED!=="true") return fail("Online submission is temporarily unavailable. Please use our existing enquiry form or contact us directly.",503);
    const url=new URL(endpoint);
    if(url.protocol!=="https:" || url.hostname!=="script.google.com" || url.username || url.password || (url.port && url.port!=="443") || !/^\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(url.pathname) || url.search || url.hash) return fail("The enquiry service is unavailable.",503);
    const data=serializeWebhookJson(payload), timestamp=String(Date.now());
    const signature=createHmac("sha256",secret).update(timestamp+"."+data).digest("hex");
    try {
      const signal=AbortSignal.timeout(15000);
      let result=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({timestamp,data,signature}),signal,redirect:"manual",cache:"no-store"});
      // Apps Script normally returns a 302 to its read-only response host.
      if([301,302,303].includes(result.status)){
        const location=result.headers.get("location");
        if(!location)return fail("Could not confirm your enquiry was saved. Please retry.",502);
        const redirect=new URL(location,url);
        if(redirect.protocol!=="https:"||redirect.hostname!=="script.googleusercontent.com"||redirect.username||redirect.password||(redirect.port&&redirect.port!=="443"))return fail("Could not confirm your enquiry was saved. Please retry.",502);
        result=await fetch(redirect,{method:"GET",signal,redirect:"error",cache:"no-store"});
      }
      if(!result.ok) return fail("Could not save your enquiry. Please retry.",502);
      const response=await readResponseJson(result,16384);
      if(!response || typeof response!=="object" || !("success" in response) || !("reference" in response) || response.success!==true || response.reference!==reference) return fail("Could not confirm your enquiry was saved. Please retry.",502);
    } catch {return fail("Could not confirm your enquiry was saved. Please retry.",502);}
    return NextResponse.json({success:true,reference});
  } catch(error) {if(error instanceof InputError)return fail(error.message,error.status);return fail("Could not process your enquiry. Please try again.",400);}
}
