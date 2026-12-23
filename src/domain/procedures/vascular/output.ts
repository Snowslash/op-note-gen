import { formatDateTimeValue, hasText } from "../../formatters.ts";
import { PROCEDURE_DEFINITIONS } from "../../registry.ts";
import type { OutputMode, VascularProcedureInput } from "../../types.ts";
import { fieldValue, vascularDefinitions, vascularFieldVisible, type VascularField } from "./index.ts";
import { populatedSite } from "./sites.ts";

function line(label: string, value: string) {
  return hasText(value) ? `${label}: ${value.trim()}` : "";
}

// Plans are shared by all modes. Extent and observations have narrower projections.
export function fieldLines(values: VascularProcedureInput, fields: readonly VascularField[], mode: OutputMode = "full") {
  return fields
    .filter((field) => mode === "full" || field[mode])
    .filter((field) => vascularFieldVisible(values, field))
    .map((field) => line(field.label, fieldValue(values, field.field)))
    .filter(Boolean).join("\n");
}

function coreLines(values: VascularProcedureInput) {
  const team = values.additionalTeamMembers
    .filter(({ name }) => hasText(name))
    .map(({ role, name }) => line(role.trim() || "Team member", name)).join("; ");
  return [
    hasText(values.operationDateTime) && line("Operation date and time", formatDateTimeValue(values.operationDateTime.trim())),
    line("Case classification", values.caseClassification),
    line("Surgeon", values.surgeon),
    line("Assistant", values.assistant),
    line("Supervising consultant", values.supervisingConsultant),
    line("Anaesthetic", values.anaesthetic),
    line("Anaesthetist", values.anaesthetist),
    line("Additional team members", team),
    line("Operative diagnosis", values.operativeDiagnosis),
    line("Indication", values.indication),
    line("Findings", values.findings),
  ].filter(Boolean).join("\n");
}

export function generateVascularNote(values: VascularProcedureInput, mode: OutputMode): string {
  const { extent, operative, completion, plan } = vascularDefinitions[values.procedureId];
  const sites = values.procedureId === "toe-ray-amputation"
    ? values.sites.filter(populatedSite).map(({ digit, kind, level }, index) => `Site ${index + 1}: ${digit} ${kind} — ${level.trim()}`)
    : [];
  const identity = [
    line("Procedure", PROCEDURE_DEFINITIONS[values.procedureId].label),
    line("Side", values.side),
    ...sites,
    fieldLines(values, extent, mode),
  ].filter(Boolean).join("\n");
  const instructions = fieldLines(values, plan);
  if (mode === "postOp") {
    return [identity, instructions || "Post-operative plan: no plan details entered."].join("\n\n");
  }
  const operation = fieldLines(values, operative, mode);
  const observations = fieldLines(values, completion, mode);
  if (mode === "handover") {
    const summary = [line("Findings", values.findings), operation, observations].filter(Boolean).join("\n");
    return [identity, summary, instructions].filter(Boolean).join("\n\n");
  }
  return [
    identity, coreLines(values), operation && `Operation:\n${operation}`, observations,
    instructions && `Post-operative plan:\n${instructions}`,
  ].filter(Boolean).join("\n\n");
}
