import { AmputationSites } from "./AmputationSites";
import { isOrthopaedic, isVascular } from "../domain";
import type { AmputationSite, FieldValidationError, ImplantRecord, ProcedureInput } from "../domain";
import type { ProcedureControlState } from "../app/procedure-state";
import { PROCEDURE_FORM_DEFINITIONS, type ClearTarget, type ProcedureFieldDefinition, type SelectCustomFieldDefinition } from "../app/procedure-form-definitions";
import { ImplantRows } from "./ImplantRows";
import { Checkbox } from "./ui/checkbox";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Textarea } from "./ui/textarea";

interface ProcedureOperativeDetailsProps {
  values: ProcedureInput;
  controls: ProcedureControlState;
  errors?: Partial<Record<FieldValidationError["field"], string>>;
  onValueChange: (field: string, value: string | boolean, clearFields?: ClearTarget[]) => void;
  onCustomChoiceChange: (field: string, choice: string, options: readonly string[]) => void;
  onCustomValueChange: (field: string, value: string) => void;
  siteErrors?: FieldValidationError[];
  onSitesChange?: (sites: AmputationSite[]) => void;
  onAddImplant?: () => void;
  onRemoveImplant?: (id: string) => void;
  onMoveImplant?: (id: string, direction: "up" | "down") => void;
  onImplantChange?: (id: string, changes: Partial<Omit<ImplantRecord, "id">>) => void;
}

export function ProcedureOperativeDetails({
  values,
  controls,
  errors = {},
  onValueChange,
  onCustomChoiceChange,
  onCustomValueChange,
  siteErrors = [],
  onSitesChange,
  onAddImplant,
  onRemoveImplant,
  onMoveImplant,
  onImplantChange,
}: ProcedureOperativeDetailsProps) {
  const definition = PROCEDURE_FORM_DEFINITIONS[values.procedureId];
  const record = values as unknown as Record<string, unknown>;
  const isAnkleOrif = values.procedureId === "ankle-orif";
  const vascular = isVascular(values);

  return (
    <section aria-labelledby="operative-details-heading" className="space-y-5">
      <div>
        <h2 id="operative-details-heading" className="font-serif text-2xl">{isAnkleOrif ? "Ankle ORIF details" : "Operative details"}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{definition.hint}</p>
      </div>
      {values.procedureId === "toe-ray-amputation" && onSitesChange && (
        <AmputationSites sites={values.sites} errors={siteErrors} onChange={onSitesChange} />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {definition.fields.map((field) => isVisible(field, record) ? (
          <ProcedureField
            key={field.field}
            vascular={vascular}
            definition={field}
            procedureId={values.procedureId}
            value={scalarValue(record[field.field])}
            control={controls.choices[field.field]}
            error={field.field === "implantsUsed" ? errors.implantsUsed : undefined}
            onValueChange={onValueChange}
            onCustomChoiceChange={onCustomChoiceChange}
            onCustomValueChange={onCustomValueChange}
          />
        ) : null)}
        {isOrthopaedic(values) && values.implantsUsed === "yes" && onAddImplant && onRemoveImplant && onMoveImplant && onImplantChange && (
          <ImplantRows implants={values.implants} onAdd={onAddImplant} onRemove={onRemoveImplant} onMove={onMoveImplant} onChange={onImplantChange} />
        )}
      </div>
    </section>
  );
}

function scalarValue(value: unknown): string | boolean {
  return typeof value === "string" || typeof value === "boolean" ? value : "";
}

function isVisible(field: ProcedureFieldDefinition, values: Record<string, unknown>) {
  return !field.showWhen || values[field.showWhen.field] === field.showWhen.equals;
}

interface ProcedureFieldProps {
  vascular: boolean;
  definition: ProcedureFieldDefinition;
  procedureId: string;
  value: string | boolean;
  control?: { choice: string; custom: string };
  error?: string;
  onValueChange: (field: string, value: string | boolean, clearFields?: ClearTarget[]) => void;
  onCustomChoiceChange: (field: string, choice: string, options: readonly string[]) => void;
  onCustomValueChange: (field: string, value: string) => void;
}

function ProcedureField({
  vascular,
  definition,
  procedureId,
  value,
  control,
  error,
  onValueChange,
  onCustomChoiceChange,
  onCustomValueChange,
}: ProcedureFieldProps) {
  const id = `${procedureId}-${definition.field}`;
  const className = vascular ? "grid min-w-0 content-start gap-1.5 text-sm font-medium" : definition.wide ? "grid gap-1.5 text-sm font-medium sm:col-span-2" : "grid gap-1.5 text-sm font-medium";

  if (definition.kind === "textarea") {
    const patchHelp = definition.field === "patchIdentifier";
    return (
      <div className={className}>
        <label htmlFor={id}>{definition.label}</label>
        <Textarea id={id} aria-describedby={patchHelp ? "patch-help" : undefined} value={String(value)} onChange={(event) => onValueChange(definition.field, event.target.value)} />
        {patchHelp && <p id="patch-help" className="font-normal text-muted-foreground">Enter the material and available identifiers. If an identifier does not apply, say so. Verify against the theatre record.</p>}
      </div>
    );
  }

  if (definition.kind === "text") {
    return <label className={className} htmlFor={id}>{definition.label}<Input id={id} value={String(value)} onChange={(event) => onValueChange(definition.field, event.target.value)} /></label>;
  }

  if (definition.kind === "checkbox") {
    return (
      <div className={definition.wide ? "sm:col-span-2" : undefined}>
        <div className="flex items-center gap-3">
          <Checkbox
            checked={Boolean(value)}
            id={id}
            onCheckedChange={(checked) => {
              const next = checked === true;
              onValueChange(definition.field, next, next === definition.clearRule?.unless ? undefined : definition.clearRule?.fields);
            }}
          />
          <label className="text-sm font-medium" htmlFor={id}>{definition.label}</label>
        </div>
      </div>
    );
  }

  if (definition.kind === "radio") {
    const errorId = error ? `${id}-error` : undefined;
    return (
      <fieldset aria-describedby={errorId} aria-invalid={Boolean(error)} className={definition.wide ? "grid gap-2 sm:col-span-2" : "grid gap-2"}>
        <legend className="text-sm font-medium">{definition.label}</legend>
        <RadioGroup aria-label={definition.label} className="flex flex-wrap gap-4" value={String(value)} onValueChange={(next) => onValueChange(definition.field, next, next === definition.clearRule?.unless ? undefined : definition.clearRule?.fields)}>
          {definition.options.map((option) => (
            <span className="flex items-center gap-2" key={option}>
              <RadioGroupItem id={`${id}-${slug(option)}`} value={option} />
              <label className="text-sm" htmlFor={`${id}-${slug(option)}`}>{definition.label} {option}</label>
            </span>
          ))}
        </RadioGroup>
        {error && <span className="text-sm text-destructive" id={errorId}>{error}</span>}
      </fieldset>
    );
  }

  if (definition.kind === "select") {
    return (
      <label className={className} htmlFor={id}>
        {definition.label}
        <select
          className="h-9 w-full min-w-0 rounded-sm border border-input bg-card px-3 text-sm"
          id={id}
          value={String(value)}
          onChange={(event) => {
            const next = event.target.value;
            onValueChange(definition.field, next, next === definition.clearRule?.unless ? undefined : definition.clearRule?.fields);
          }}
        >
          <option value="">{vascular ? "Select" : `Select ${definition.label.toLowerCase()}`}</option>
          {definition.options.map((option) => <option key={option} value={option}>{displayOption(option)}</option>)}
        </select>
      </label>
    );
  }

  if (definition.kind !== "select-custom") return null;
  const customDefinition = definition as SelectCustomFieldDefinition;
  const valueString = String(value);
  const valueIsStandard = customDefinition.options.includes(valueString);
  const choice = control?.choice || (valueIsStandard ? valueString : valueString ? "Custom / other" : "");
  const custom = control?.custom || (!valueIsStandard ? valueString : "");

  return (
    <>
      <label className={className} htmlFor={id}>
        {definition.label}
        <select
          className="h-9 rounded-sm border border-input bg-card px-3 text-sm"
          id={id}
          value={choice}
          onChange={(event) => onCustomChoiceChange(customDefinition.field, event.target.value, customDefinition.options)}
        >
          <option value="">Select {definition.label.toLowerCase()}</option>
          {customDefinition.options.map((option) => <option key={option} value={option}>{option}</option>)}
          <option value="Custom / other">Custom / other</option>
        </select>
      </label>
      {choice === "Custom / other" && (
        <label className={className} htmlFor={`${id}-custom`}>
          {customDefinition.customLabel}
          <Input id={`${id}-custom`} value={custom} onChange={(event) => onCustomValueChange(customDefinition.field, event.target.value)} />
        </label>
      )}
    </>
  );
}

function displayOption(option: string) {
  if (option === "yes") return "Yes";
  if (option === "no") return "No";
  if (option === "not applicable") return "Not applicable";
  return option;
}

function slug(value: string) {
  return value.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replaceAll(/(^-|-$)/g, "");
}
