import { additionalWork, amputationCompletion, amputationEnd, amputationStart, majorPlan } from "./shared.ts";

export const throughKneeAmputation = {
  extent: [],
  operative: [
    ...amputationStart,
    { field: "vesselControl", label: "Vessel control", kind: "textarea" },
    { field: "kneeDisarticulation", label: "Disarticulation details", kind: "textarea" },
    { field: "condylesPatella", label: "Femoral condyles / patella management", kind: "textarea" },
    { field: "nerveManagement", label: "Nerve management", kind: "textarea" },
    { field: "muscleManagement", label: "Muscle stabilisation / coverage", kind: "textarea" },
    ...amputationEnd,
    ...additionalWork,
  ],
  completion: amputationCompletion,
  plan: majorPlan,
} as const;
