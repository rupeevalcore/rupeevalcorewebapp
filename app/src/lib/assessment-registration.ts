import type { LifeStageId } from "./financial-knowledge/types";
export const ASSESSMENT_SOURCE = "Financial knowledge assessment";
export const ASSESSMENT_STAGE_LABELS:Record<LifeStageId,string> = {
  school:"School Student",college:"College Student",professional:"Working Professional",
  family:"Family / Parent","later-life":"Preparing for Later Life"
};
export const ASSESSMENT_ROLES = ["adult","guardian"] as const;
export type AssessmentRole=typeof ASSESSMENT_ROLES[number];
