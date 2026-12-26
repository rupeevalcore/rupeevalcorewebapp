import { NextResponse } from "next/server";
import { assertRequest, readLimited, makeLimiter, InputError, validEmail } from "@/lib/request-safety";
import { getAssessmentConfig, saveAssessmentContact } from "@/lib/assessment-webhook";
import { ASSESSMENT_ROLES, ASSESSMENT_STAGE_LABELS, type AssessmentRole } from "@/lib/assessment-registration";
import { issueAssessmentSession, verifyAssessmentSession } from "@/lib/assessment-session";
import type { LifeStageId } from "@/lib/financial-knowledge/types";
export const runtime="nodejs";
const allowed=makeLimiter(8,120);
const headers={"Cache-Control":"no-store"};
export async function GET(request:Request){
  const config=getAssessmentConfig();
  const ticket=request.headers.get("x-assessment-session");
  if(!ticket)return NextResponse.json({available:!!config},{headers});
  const stage=config?verifyAssessmentSession(ticket,config.secret):null;
  return NextResponse.json({available:!!config,registrationStage:stage&&Object.prototype.hasOwnProperty.call(ASSESSMENT_STAGE_LABELS,stage)?stage:null},{headers});
}
export async function POST(request:Request){
  const fail=(error:string,status:number)=>NextResponse.json({success:false,error},{status,headers:{...headers,...(status===429?{"Retry-After":"600"}:{})}});
  try{
    assertRequest(request,"application/json");
    if(!allowed(request))return fail("Please wait before trying to register again.",429);
    const body=JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(await readLimited(request,4096)));
    if(!body||typeof body!=="object"||Array.isArray(body))return fail("Invalid registration.",400);
    // Do not accept quiz responses, scores, financial information, child details
    // or user-defined source labels in this contact-only endpoint.
    const fields=["stage","respondentRole","adultConfirmed","name","email","phone","consent","contactConsent","reference","website_url"];
    if(Object.keys(body).some(key=>!fields.includes(key)))return fail("Please provide contact details only.",400);
    const val=(key:string,max:number)=>{
      const value=body[key];
      if(value===undefined)return "";
      if(typeof value!=="string"||value.length>max||/[\u0000-\u001f\u007f]/.test(value))throw new InputError(400,"Invalid contact details.");
      return value.trim();
    };
    const stage=val("stage",20) as LifeStageId,respondentRole=val("respondentRole",20) as AssessmentRole;
    if(!Object.prototype.hasOwnProperty.call(ASSESSMENT_STAGE_LABELS,stage))return fail("Select a valid learning stage.",400);
    if(!ASSESSMENT_ROLES.includes(respondentRole)||(stage==="school"&&respondentRole!=="guardian")||body.adultConfirmed!==true)return fail("An adult learner or parent/guardian must register using their own contact details.",400);
    if(typeof body.contactConsent!=="boolean")return fail("Invalid contact preference.",400);
    if(body.consent!==true)return fail("Please confirm consent to store the registration contact details before beginning.",400);
    const name=val("name",100),email=val("email",254),phone=val("phone",25),reference=val("reference",36);
    if(name.length<2||(!email&&!phone))return fail("Enter your name and one contact method.",400);
    if(email&&!validEmail(email))return fail("Enter a valid email address.",400);
    if(phone&&(!/^[+\d() .-]{7,25}$/.test(phone)||!/^\d{7,15}$/.test(phone.replace(/\D/g,""))))return fail("Enter a valid phone number.",400);
    if(!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(reference))return fail("Invalid registration reference.",400);
    if(val("website_url",200))return fail("Unable to verify registration. Please try again.",400);
    const config=getAssessmentConfig();
    if(!config)return fail("Registration is temporarily unavailable. No details were saved. Please try again later.",503);
    if(!await saveAssessmentContact(config,{stage,respondentRole,name,email,phone,reference,contactConsent:body.contactConsent}))return fail("We could not confirm your registration. Please retry using the same details.",502);
    return NextResponse.json({success:true,reference,sessionTicket:issueAssessmentSession(stage,config.secret)},{headers});
  }catch(error){
    if(error instanceof InputError)return fail(error.message,error.status);
    return fail("Could not process your registration. Please try again.",400);
  }
}
