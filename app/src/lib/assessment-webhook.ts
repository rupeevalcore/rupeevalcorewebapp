import { createHmac } from "node:crypto";
import { serializeWebhookJson } from "./webhook-json";
import { readResponseJson } from "./request-safety";
import { ASSESSMENT_SOURCE, ASSESSMENT_STAGE_LABELS, type AssessmentRole } from "./assessment-registration";
import type { LifeStageId } from "./financial-knowledge/types";

/** Private server-only connector. Never include secret or endpoint in browser responses. */
export function getAssessmentConfig():{endpoint:URL,secret:string}|null{
  if(process.env.ASSESSMENT_WRITE_ENABLED!=="true" || process.env.ENQUIRY_WRITE_ENABLED!=="true")return null;
  const secret=process.env.ENQUIRY_SHEETS_WEBHOOK_SECRET;
  if(!secret||secret.length<32)return null;
  try{
    const endpoint=new URL(process.env.ENQUIRY_SHEETS_WEBHOOK_URL||"");
    if(endpoint.protocol!=="https:"||endpoint.hostname!=="script.google.com"||endpoint.username||endpoint.password||(endpoint.port&&endpoint.port!=="443")||!/^\/macros\/s\/[a-zA-Z0-9_-]+\/exec$/.test(endpoint.pathname)||endpoint.search||endpoint.hash)return null;
    return {endpoint,secret};
  }catch{return null;}
}
interface AssessmentInput {stage:LifeStageId;respondentRole:AssessmentRole;name:string;email:string;phone:string;reference:string;contactConsent:boolean}
export function assessmentSheetPayload(input:AssessmentInput) {
  return {audience:"individual",interest:"financial-literacy",organization:"",participants:"",
    group:"Assessment — "+ASSESSMENT_STAGE_LABELS[input.stage],city:"",format:"",timeline:"",
    name:input.name,email:input.email,phone:input.phone,designation:"",message:"",
    consent:true,reference:input.reference,source:ASSESSMENT_SOURCE,respondentRole:input.respondentRole,contactConsent:input.contactConsent};
}
export async function saveAssessmentContact(config:{endpoint:URL,secret:string},input:AssessmentInput):Promise<boolean>{
  const data=serializeWebhookJson(assessmentSheetPayload(input)),timestamp=String(Date.now());
  const signature=createHmac("sha256",config.secret).update(timestamp+"."+data).digest("hex");
  try{
    const signal=AbortSignal.timeout(15000);
    let result=await fetch(config.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({timestamp,data,signature}),signal,redirect:"manual",cache:"no-store"});
    if([301,302,303].includes(result.status)){
      const location=result.headers.get("location");if(!location)return false;
      const redirect=new URL(location,config.endpoint);
      if(redirect.protocol!=="https:"||redirect.hostname!=="script.googleusercontent.com"||redirect.username||redirect.password||(redirect.port&&redirect.port!=="443"))return false;
      result=await fetch(redirect,{method:"GET",signal,redirect:"error",cache:"no-store"});
    }
    if(!result.ok)return false;
    const response=await readResponseJson(result,16384);
    return !!response&&typeof response==="object"&&"success" in response&&"reference" in response&&response.success===true&&response.reference===input.reference;
  }catch{return false;}
}
