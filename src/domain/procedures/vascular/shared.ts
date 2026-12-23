export const yesNo = ["yes", "no"] as const;
export const digits = ["1st", "2nd", "3rd", "4th", "5th"];
export const amputationTypes = ["toe", "ray"];

export const amputationStart = [
  { field: "position", label: "Position", kind: "text" },
  { field: "tourniquetUsed", label: "Tourniquet used", kind: "select", options: ["yes", "no", "not applicable"] },
  { field: "tourniquetSite", label: "Tourniquet site", kind: "text", showWhen: { field: "tourniquetUsed", equals: "yes" } },
  { field: "tourniquetPressure", label: "Tourniquet pressure", kind: "text", showWhen: { field: "tourniquetUsed", equals: "yes" } },
  { field: "tourniquetDuration", label: "Tourniquet duration", kind: "text", showWhen: { field: "tourniquetUsed", equals: "yes" } },
  { field: "incisionFlaps", label: "Incision / flap design", kind: "textarea" },
] as const;

export const amputationEnd = [
  { field: "washout", label: "Irrigation / washout", kind: "textarea" },
  { field: "tissueAssessment", label: "Tissue viability / perfusion at completion", kind: "textarea", handover: true },
] as const;

export const arterialStart = [
  { field: "position", label: "Position", kind: "textarea" },
  { field: "incisionExposure", label: "Incision / exposure", kind: "textarea" },
  { field: "arterialControl", label: "Arteries controlled", kind: "textarea" },
  { field: "anticoagulation", label: "Intraoperative anticoagulation / monitoring", kind: "textarea" },
  { field: "clamping", label: "Clamping / clamp times", kind: "textarea" },
] as const;

export const arterialRepair = [
  { field: "arterialRepair", label: "Arterial closure / reconstruction", kind: "textarea" },
  { field: "patchUsed", label: "Patch used", kind: "select", options: yesNo },
  { field: "patchMaterial", label: "Patch material / source", kind: "textarea", showWhen: { field: "patchUsed", equals: "yes" } },
  { field: "patchIdentifier", label: "Patch product / lot / serial / reference", kind: "textarea", showWhen: { field: "patchUsed", equals: "yes" } },
  { field: "flowRestoration", label: "Flushing / de-airing / restoration of flow", kind: "textarea" },
  { field: "completionAssessment", label: "Completion assessment / result", kind: "textarea", handover: true },
  { field: "reversal", label: "Anticoagulation reversal", kind: "textarea" },
] as const;

export const additionalWork = [
  { field: "additionalOperativeDetails", label: "Additional operative details", kind: "textarea" },
  { field: "additionalProcedurePerformed", label: "Additional procedure performed", kind: "select", options: yesNo },
  { field: "additionalProcedureDetails", label: "Additional procedure", kind: "textarea", showWhen: { field: "additionalProcedurePerformed", equals: "yes" }, handover: true },
  { field: "additionalProcedureReason", label: "Reason for additional procedure", kind: "textarea", showWhen: { field: "additionalProcedurePerformed", equals: "yes" } },
] as const;

const tissue = [
  { field: "tissueDetails", label: "Tissue removed, added or altered", kind: "textarea" },
  { field: "specimensOrSamples", label: "Specimens / samples sent", kind: "textarea" },
] as const;

const completionEnd = [
  { field: "otherMaterials", label: "Other implanted materials / identifiers", kind: "textarea" },
  { field: "bloodLoss", label: "Estimated blood loss", kind: "text" },
  { field: "complications", label: "Complications", kind: "textarea", handover: true },
  { field: "haemostasisDetails", label: "Haemostasis", kind: "textarea" },
  { field: "drainStatus", label: "Drain placed", kind: "select", options: yesNo, handover: true },
  { field: "drainDetails", label: "Drain type / location", kind: "textarea", showWhen: { field: "drainStatus", equals: "yes" }, handover: true },
  { field: "woundState", label: "Wound at completion", kind: "select", options: ["Closed", "Partially closed", "Left open"], handover: true },
  { field: "closureDetails", label: "Wound closure technique", kind: "textarea" },
  { field: "openWoundDetails", label: "Open wound management", kind: "textarea", handover: true },
  { field: "dressing", label: "Dressing applied", kind: "textarea", handover: true },
] as const;

export const amputationCompletion = [
  ...tissue,
  { field: "marginSamples", label: "Separately labelled margin samples sent", kind: "textarea" },
  ...completionEnd,
] as const;

export const arterialCompletion = [...tissue, ...completionEnd] as const;

export const planStart = [
  { field: "destination", label: "Postoperative destination", kind: "textarea" },
  { field: "antibioticProphylaxis", label: "Antibiotic prophylaxis", kind: "textarea" },
  { field: "dvtProphylaxis", label: "DVT prophylaxis", kind: "textarea" },
  { field: "analgesia", label: "Analgesia plan", kind: "textarea" },
] as const;

export const planEnd = [
  { field: "woundCare", label: "Wound / dressing care", kind: "textarea" },
  { field: "drainPlan", label: "Drain plan", kind: "textarea", showWhen: { field: "drainStatus", equals: "yes" } },
  { field: "followUp", label: "Follow-up", kind: "textarea" },
  { field: "postOpPlan", label: "Other postoperative instructions", kind: "textarea" },
] as const;

export const footPlan = [
  ...planStart,
  { field: "footChecks", label: "Foot / wound observations", kind: "textarea" },
  { field: "offloading", label: "Weight-bearing / offloading", kind: "textarea" },
  { field: "sampleReview", label: "Sample review / antibiotic treatment plan", kind: "textarea" },
  { field: "furtherSurgery", label: "Further surgery / wound review plan", kind: "textarea" },
  ...planEnd,
] as const;

export const majorPlan = [
  ...planStart,
  { field: "stumpChecks", label: "Stump observations", kind: "textarea" },
  { field: "rehabilitation", label: "Positioning / mobilisation / rehabilitation", kind: "textarea" },
  { field: "furtherSurgery", label: "Further surgery / wound review plan", kind: "textarea" },
  ...planEnd,
] as const;
