import { additionalWork, amputationCompletion, amputationEnd, amputationStart, footPlan } from "./shared.ts";

export const toeRayAmputation = {
  extent: [],
  operative: [
    ...amputationStart,
    { field: "digitalDissection", label: "Digital dissection / tendon and vessel management", kind: "textarea" },
    { field: "digitalResection", label: "Disarticulation / bone work", kind: "textarea" },
    { field: "digitalDebridement", label: "Debridement / residual tissue findings", kind: "textarea" },
    ...amputationEnd,
    ...additionalWork,
  ],
  completion: amputationCompletion,
  plan: footPlan,
} as const;
