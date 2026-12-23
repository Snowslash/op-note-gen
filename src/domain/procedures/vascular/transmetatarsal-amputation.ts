import { additionalWork, amputationCompletion, amputationEnd, amputationStart, footPlan } from "./shared.ts";

export const transmetatarsalAmputation = {
  extent: [],
  operative: [
    ...amputationStart,
    { field: "forefootDissection", label: "Forefoot dissection / tendon and vessel management", kind: "textarea" },
    { field: "metatarsalCuts", label: "Metatarsal division levels / contouring", kind: "textarea" },
    { field: "forefootDebridement", label: "Debridement / residual tissue findings", kind: "textarea" },
    { field: "forefootCoverage", label: "Soft tissue coverage", kind: "textarea" },
    ...amputationEnd,
    ...additionalWork,
  ],
  completion: amputationCompletion,
  plan: footPlan,
} as const;
