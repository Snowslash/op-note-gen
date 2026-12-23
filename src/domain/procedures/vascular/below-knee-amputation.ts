import { additionalWork, amputationCompletion, amputationEnd, amputationStart, majorPlan } from "./shared.ts";

export const belowKneeAmputation = {
  extent: [],
  operative: [
    ...amputationStart,
    { field: "vesselControl", label: "Vessel control", kind: "textarea" },
    { field: "tibialDivision", label: "Tibial division / shaping", kind: "textarea" },
    { field: "fibularDivision", label: "Fibular division / shaping", kind: "textarea" },
    { field: "nerveManagement", label: "Nerve management", kind: "textarea" },
    { field: "muscleManagement", label: "Muscle stabilisation / coverage", kind: "textarea" },
    ...amputationEnd,
    ...additionalWork,
  ],
  completion: amputationCompletion,
  plan: majorPlan,
} as const;
