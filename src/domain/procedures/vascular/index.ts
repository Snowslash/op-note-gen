import { toeRayAmputation } from "./toe-ray-amputation.ts";
import { transmetatarsalAmputation } from "./transmetatarsal-amputation.ts";
import { belowKneeAmputation } from "./below-knee-amputation.ts";
import { throughKneeAmputation } from "./through-knee-amputation.ts";
import { aboveKneeAmputation } from "./above-knee-amputation.ts";
import { carotidEndarterectomy } from "./carotid-endarterectomy.ts";
import { commonFemoralEndarterectomy } from "./common-femoral-endarterectomy.ts";
import type { VascularProcedureId, VascularProcedureInput } from "../../types.ts";

export { digits, amputationTypes } from "./shared.ts";

export interface VascularField {
  field: string;
  label: string;
  kind: "text" | "textarea" | "select";
  options?: readonly string[];
  showWhen?: { field: string; equals: string };
  handover?: boolean;
  postOp?: boolean;
}

export const vascularDefinitions = {
  "toe-ray-amputation": toeRayAmputation,
  "transmetatarsal-amputation": transmetatarsalAmputation,
  "below-knee-amputation": belowKneeAmputation,
  "through-knee-amputation": throughKneeAmputation,
  "above-knee-amputation": aboveKneeAmputation,
  "carotid-endarterectomy": carotidEndarterectomy,
  "common-femoral-endarterectomy": commonFemoralEndarterectomy,
} as const;

export function vascularFields(id: VascularProcedureId): readonly VascularField[] {
  const { extent, operative, completion, plan } = vascularDefinitions[id];
  return [...extent, ...operative, ...completion, ...plan];
}

export function fieldValue(values: VascularProcedureInput, field: string): string {
  const value = values[field as keyof VascularProcedureInput];
  return typeof value === "string" ? value : "";
}

export function vascularFieldVisible(values: VascularProcedureInput, { field, showWhen }: VascularField) {
  if (field === "closureDetails") return values.woundState === "Closed" || values.woundState === "Partially closed";
  if (field === "openWoundDetails") return values.woundState === "Left open" || values.woundState === "Partially closed";
  return !showWhen || fieldValue(values, showWhen.field) === showWhen.equals;
}
