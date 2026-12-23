import { hasText } from "../../formatters.ts";
import type { VascularProcedureInput } from "../../types.ts";
import { vascularDefinitions } from "./index.ts";
import { fieldLines } from "./output.ts";

export function vascularWarnings(values: VascularProcedureInput): string[] {
  const warnings: string[] = [];
  const { operative, plan } = vascularDefinitions[values.procedureId];
  if (!hasText(values.operationDateTime)) warnings.push("Operation date and time not entered.");
  if (!fieldLines(values, operative)) warnings.push("No operative details entered beyond the procedure and site.");

  if (values.procedureId === "carotid-endarterectomy" || values.procedureId === "common-femoral-endarterectomy") {
    if (values.procedureId === "carotid-endarterectomy" && values.shuntUsed === "yes" && !hasText(values.shuntDetails)) {
      warnings.push("Shunt use recorded without details.");
    }
    if (values.patchUsed === "yes") {
      if (!hasText(values.patchMaterial)) warnings.push("Patch use recorded without material or source.");
      if (!hasText(values.patchIdentifier)) warnings.push("Patch identifier not entered. Check the theatre record or state if not applicable.");
    }
  } else if (values.tourniquetUsed === "yes" && ![values.tourniquetSite, values.tourniquetPressure, values.tourniquetDuration].every(hasText)) {
    warnings.push("Tourniquet use recorded without complete site, pressure and duration details.");
  }
  if (values.additionalProcedurePerformed === "yes" && (!hasText(values.additionalProcedureDetails) || !hasText(values.additionalProcedureReason))) {
    warnings.push("Additional procedure recorded. Check the procedure details and reason.");
  }
  if (!hasText(values.complications)) warnings.push("Complications not recorded. Enter the finding or explicitly state none if accurate.");
  if (values.drainStatus === "yes" && !hasText(values.drainDetails)) warnings.push("Drain details not entered.");
  if (!hasText(values.woundState)) warnings.push("Wound state at completion not recorded.");
  if ((values.woundState === "Closed" || values.woundState === "Partially closed") && !hasText(values.closureDetails)) {
    warnings.push("Wound closure technique not recorded.");
  }
  if ((values.woundState === "Left open" || values.woundState === "Partially closed") && !hasText(values.openWoundDetails)) {
    warnings.push("Open wound management not recorded.");
  }
  if (!fieldLines(values, plan)) warnings.push("No postoperative instructions entered.");
  return warnings;
}
