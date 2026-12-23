import { hasText } from "../../formatters.ts";
import type { AmputationSite, FieldValidationError } from "../../types.ts";
import { amputationTypes, digits } from "./shared.ts";

export function populatedSite({ digit, kind, level }: AmputationSite) {
  return hasText(digit) || hasText(kind) || hasText(level);
}

export function validateSites(sites: AmputationSite[]): FieldValidationError[] {
  if (!sites.some(populatedSite)) {
    return [{ field: "sites", siteIndex: 0, siteField: "digit", message: "Enter at least one toe or ray and its final level." }];
  }
  const errors: FieldValidationError[] = [];
  const seen = new Set<string>();
  sites.forEach((site, siteIndex) => {
    if (!populatedSite(site)) return;
    const { digit, kind, level } = site;
    const validDigit = digits.includes(digit);
    if (!validDigit || !amputationTypes.includes(kind) || !hasText(level)) {
      errors.push({
        field: "sites", siteIndex,
        siteField: !validDigit ? "digit" : !amputationTypes.includes(kind) ? "kind" : "level",
        message: "Complete the digit, amputation type and final level for this site, or remove it.",
      });
    } else if (seen.has(digit)) {
      errors.push({ field: "sites", siteIndex, siteField: "digit", message: "Record the final procedure for this digit in one row." });
    }
    if (validDigit) seen.add(digit);
  });
  return errors;
}
