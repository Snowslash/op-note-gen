import { createSite } from "../app/procedure-state";
import type { AmputationSite, FieldValidationError } from "../domain";
import { amputationTypes, digits } from "../domain/procedures/vascular";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface AmputationSitesProps {
  sites: AmputationSite[];
  errors: FieldValidationError[];
  onChange: (sites: AmputationSite[]) => void;
}

export function AmputationSites({ sites, errors, onChange }: AmputationSitesProps) {
  function change(site: AmputationSite, field: "digit" | "kind" | "level", value: string) {
    const clearLevel = field !== "level" && site[field] && site[field] !== value;
    const edited = { ...site, [field]: value, ...(clearLevel ? { level: "" } : {}) };
    onChange(sites.map((row) => row.id === site.id ? edited : row));
  }

  return (
    <div className="space-y-4 border-y border-border py-4">
      <p className="text-sm text-muted-foreground">Use one row per digit on this foot. Record the final level, including any metatarsal resection for a ray.</p>
      {sites.map((site, index) => {
        const error = errors.find((entry) => entry.siteIndex === index);
        const errorId = `site-${index}-error`;
        const name = `Site ${index + 1}`;
        const invalid = (key: string) => error?.siteField === key ? { "aria-invalid": true, "aria-describedby": errorId } : {};
        return (
          <fieldset key={site.id} className="min-w-0 space-y-2">
            <legend className="font-semibold">{name}</legend>
            <div className="grid grid-cols-2 items-end gap-3 lg:grid-cols-[7rem_10rem_minmax(0,1fr)_auto]">
              {([ ["digit", "Digit", digits], ["kind", "Amputation type", amputationTypes] ] as const).map(([key, label, options]) => (
                <label key={key} className="grid min-w-0 gap-1.5 text-sm font-medium">
                  {label}
                  <select
                    className="h-9 w-full min-w-0 rounded-sm border border-input bg-card px-3 text-sm"
                    aria-label={`${name} ${label.toLowerCase()}`}
                    {...invalid(key)}
                    value={site[key]}
                    onChange={(event) => change(site, key, event.target.value)}
                  >
                    <option value="">Select</option>
                    {options.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>
              ))}
              <label className="col-span-2 grid min-w-0 gap-1.5 text-sm font-medium lg:col-span-1">
                Final level
                <Input aria-label={`${name} final level`} {...invalid("level")} value={site.level} onChange={(event) => change(site, "level", event.target.value)} />
              </label>
              {sites.length > 1 && (
                <Button className="col-span-2 justify-self-start lg:col-span-1" type="button" size="sm" variant="outline"
                  onClick={() => onChange(sites.filter((row) => row.id !== site.id))}>Remove site {index + 1}</Button>
              )}
            </div>
            {error && <p id={errorId} className="text-sm text-destructive">{error.message}</p>}
          </fieldset>
        );
      })}
      <Button size="sm" type="button" variant="outline" onClick={() => onChange([...sites, createSite()])}>Add site</Button>
    </div>
  );
}
