import { additionalWork, arterialCompletion, arterialRepair, arterialStart, planEnd, planStart, yesNo } from "./shared.ts";

export const carotidEndarterectomy = {
  extent: [],
  operative: [
    ...arterialStart,
    { field: "cerebralMonitoring", label: "Cerebral monitoring / observations", kind: "textarea" },
    { field: "shuntUsed", label: "Carotid shunt used", kind: "select", options: yesNo },
    { field: "shuntDetails", label: "Shunt details", kind: "textarea", showWhen: { field: "shuntUsed", equals: "yes" } },
    { field: "carotidTechnique", label: "Carotid endarterectomy technique", kind: "textarea" },
    { field: "carotidPlaque", label: "Plaque extent / endarterectomy endpoints", kind: "textarea" },
    { field: "carotidEndpointWork", label: "Endpoint management", kind: "textarea" },
    { field: "nerveFindings", label: "Cranial nerve observations", kind: "textarea" },
    ...arterialRepair,
    { field: "neurology", label: "Neurological status at completion", kind: "textarea", handover: true },
    ...additionalWork,
  ],
  completion: arterialCompletion,
  plan: [
    ...planStart,
    { field: "neuroChecks", label: "Neurological observations", kind: "textarea" },
    { field: "bpPlan", label: "Blood pressure plan", kind: "textarea" },
    { field: "neckChecks", label: "Neck / airway observations", kind: "textarea" },
    { field: "antithromboticPlan", label: "Antiplatelet / anticoagulation plan", kind: "textarea" },
    ...planEnd,
  ],
} as const;
