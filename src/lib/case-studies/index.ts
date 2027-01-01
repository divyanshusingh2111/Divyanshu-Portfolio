import type { CaseStudy, CaseStudyId } from "./types";
import { klimashift } from "./klimashift";
import { autoremov } from "./autoremov";
import { trivira } from "./trivira";
import { ecgPredictability } from "./ecg-predictability";
import { googlePayLite } from "./google-pay-lite";
import { gadiaLohar } from "./gadia-lohar";

export const CASE_STUDIES: Record<CaseStudyId, CaseStudy> = {
  klimashift,
  autoremov,
  trivira,
  "ecg-predictability": ecgPredictability,
  "google-pay-lite": googlePayLite,
  "gadia-lohar": gadiaLohar,
};

export const CASE_STUDY_ORDER: CaseStudyId[] = ["klimashift", "autoremov", "trivira"];

export const CASE_STUDY_LIST: CaseStudy[] = CASE_STUDY_ORDER.map((id) => CASE_STUDIES[id]);

/** Research & concept projects shown in the landing page's "Case Studies" section. */
export const RESEARCH_STUDY_ORDER: CaseStudyId[] = ["ecg-predictability", "google-pay-lite", "gadia-lohar"];

export const RESEARCH_STUDY_LIST: CaseStudy[] = RESEARCH_STUDY_ORDER.map((id) => CASE_STUDIES[id]);

/** Every case study that has its own page under /work. */
export const ALL_STUDY_ORDER: CaseStudyId[] = [...CASE_STUDY_ORDER, ...RESEARCH_STUDY_ORDER];

export function getCaseStudy(id: CaseStudyId): CaseStudy {
  return CASE_STUDIES[id];
}

export type { CaseStudy, CaseStudyId };
