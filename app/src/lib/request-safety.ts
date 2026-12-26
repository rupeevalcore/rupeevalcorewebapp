import { isIP } from "node:net";

/** Simple, bounded protection per server instance. Production must also rate-limit at the edge. */
export function makeLimiter(maxPerClient:number, maxGlobal:number, windowMs=600_000) {
 let global = { count:0, expires:0 };
 const records = new Map<string,{count:number,expires:number}>();
 return (request:Request) => {
   const now=Date.now();
   if(now>=global.expires){global={count:0,expires:now+windowMs};for(const [k,v] of records)if(v.expires<=now)records.delete(k);}
   if(global.count>=maxGlobal)return false;
   // Vercel supplies its original forwarded address even if another proxy
   // rewrites x-forwarded-for. Local dev uses forwarded-for only for its
   // trusted test/proxy setup. Neither is authentication.
   const forwarded=process.env.VERCEL==="1"
     ? request.headers.get("x-vercel-forwarded-for")||request.headers.get("x-forwarded-for")
     : request.headers.get("x-forwarded-for");
   const address=(forwarded?.split(",")[0]?.trim()||"").toLowerCase();
   const ip=isIP(address) ? address : "unknown";
   let record=records.get(ip);
   if(!record || record.expires<=now){
     if(records.size>=1000){for(const [k,v] of records)if(v.expires<=now)records.delete(k);if(records.size>=1000)return false;}
     record={count:0,expires:now+windowMs};records.set(ip,record);
   }
   if(record.count>=maxPerClient)return false;
   record.count++;global.count++;return true;
 };
}
export class InputError extends Error {
 constructor(public status:number,message:string){super(message);}
}
export function assertRequest(request:Request, contentType:string) {
 // Browser cross-site form submission is not a supported use of this endpoint.
 const origin=request.headers.get("origin");
 const url=new URL(request.url);
 if(request.headers.get("sec-fetch-site")==="cross-site")throw new InputError(403,"Cross-site requests are not accepted.");
 if(origin && origin!==url.origin){
   // Vercel reverse proxies may reconstruct the request URL; allow only the verified hostname on HTTPS.
   let parsed:URL;try{parsed=new URL(origin);}catch{throw new InputError(403,"Invalid request origin.");}
   const host=request.headers.get("host");
   if(parsed.protocol!=="https:"||parsed.host!==host||!["rupeevalcore.in","www.rupeevalcore.in"].includes(parsed.hostname))throw new InputError(403,"Invalid request origin.");
 }
 const type=request.headers.get("content-type")?.toLowerCase()||"";
 if(type.split(";")[0].trim()!==contentType)throw new InputError(415,"Unsupported request content type.");
}
export async function readLimited(request:Pick<Request,"headers"|"body">,max:number):Promise<Uint8Array<ArrayBuffer>>{
 const length=request.headers.get("content-length");
 if(length!==null&&(!/^\d+$/.test(length)||Number(length)>max))throw new InputError(413,"Request too large.");
 if(!request.body)throw new InputError(400,"Missing request body.");
 const reader=request.body.getReader();let total=0;
 const parts:Uint8Array[]=[];
 try {
  while(true){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>max){await reader.cancel().catch(()=>{});throw new InputError(413,"Request too large.");}parts.push(value);}
 } finally {reader.releaseLock();}
 const result=new Uint8Array(total);let pos=0;for(const part of parts){result.set(part,pos);pos+=part.byteLength;}return result;
}
export function escapeHtml(value:string) {
 return value.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]||c));
}
// Deliberately conservative email subset for untrusted contact fields.
// Prevent header/URI delimiters while allowing normal plus-addressed mailboxes.
export function validEmail(value:string) {
 if(value.length>254)return false;
 const parts=value.split("@");if(parts.length!==2)return false;
 const [local,domain]=parts;
 if(!local||local.length>64||!/^[A-Za-z0-9_+.-]+$/.test(local)||local.startsWith(".")||local.endsWith(".")||local.includes(".."))return false;
 const labels=domain.split(".");
 return labels.length>=2&&labels[labels.length-1].length>=2&&labels.every(label=>/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?$/.test(label));
}
export async function readResponseJson(response:Response,max=65536):Promise<unknown>{
 return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(await readLimited(response,max)));
}
