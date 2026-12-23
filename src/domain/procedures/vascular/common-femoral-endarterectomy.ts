import { additionalWork, arterialCompletion, arterialRepair, arterialStart, planEnd, planStart, yesNo } from "./shared.ts";

export const commonFemoralEndarterectomy = {
  extent: [
    { field: "profundaExtension", label: "Endarterectomy extended into profunda femoris", kind: "select", options: yesNo, handover: true, postOp: true },
    { field: "profundaExtent", label: "Profunda extent", kind: "text", showWhen: { field: "profundaExtension", equals: "yes" }, handover: true },
    { field: "sfaExtension", label: "Endarterectomy extended into superficial femoral artery", kind: "select", options: yesNo, handover: true, postOp: true },
    { field: "sfaExtent", label: "Superficial femoral extent", kind: "text", showWhen: { field: "sfaExtension", equals: "yes" }, handover: true },
  ],
  operative: [
    ...arterialStart,
    { field: "femoralArteriotomy", label: "Arteriotomy / extent", kind: "textarea" },
    { field: "femoralPlaque", label: "Plaque removal / endarterectomy endpoints", kind: "textarea" },
    { field: "femoralEndpointWork", label: "Endpoint management", kind: "textarea" },
    { field: "branchReconstruction", label: "Branch reconstruction / profundaplasty details", kind: "textarea" },
    ...arterialRepair,
    { field: "distalPerfusion", label: "Distal pulses / Doppler signals at completion", kind: "textarea", handover: true },
    ...additionalWork,
  ],
  completion: arterialCompletion,
  plan: [
    ...planStart,
    { field: "limbChecks", label: "Limb perfusion observations", kind: "textarea" },
    { field: "groinChecks", label: "Groin observations", kind: "textarea" },
    { field: "antithromboticPlan", label: "Antiplatelet / anticoagulation plan", kind: "textarea" },
    { field: "mobilisation", label: "Mobilisation plan", kind: "textarea" },
    ...planEnd,
  ],
} as const;
