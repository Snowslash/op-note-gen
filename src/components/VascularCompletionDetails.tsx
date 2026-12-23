import type { VascularProcedureInput } from "../domain";
import { fieldValue, vascularDefinitions, vascularFieldVisible, type VascularField } from "../domain/procedures/vascular";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

interface VascularCompletionProps {
  values: VascularProcedureInput;
  onValueChange: (field: string, value: string) => void;
}

export function VascularCompletionDetails({ values, onValueChange }: VascularCompletionProps) {
  const { completion, plan } = vascularDefinitions[values.procedureId];

  function renderField(definition: VascularField) {
    if (!vascularFieldVisible(values, definition)) return null;
    const { field, label, kind, options } = definition;
    const id = `vascular-${field}`;
    const value = fieldValue(values, field);
    const Control = kind === "text" ? Input : Textarea;
    return (
      <label key={field} htmlFor={id} className="grid min-w-0 content-start gap-1.5 text-sm font-medium">
        {label}
        {kind === "select" ? (
          <select id={id} className="h-9 w-full min-w-0 rounded-sm border border-input bg-card px-3 text-sm" value={value} onChange={(event) => onValueChange(field, event.target.value)}>
            <option value="">Select</option>
            {options?.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        ) : (
          <Control id={id} value={value} onChange={(event) => onValueChange(field, event.target.value)} />
        )}
      </label>
    );
  }

  return (
    <section aria-labelledby="completion-heading" className="space-y-5">
      <div>
        <h2 id="completion-heading" className="font-serif text-2xl">Completion</h2>
        <p className="mt-1 text-sm text-muted-foreground">Record only samples actually sent. Identify the source of each specimen and any separate margin sample.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{completion.map(renderField)}</div>
      <div className="border-t border-border pt-5">
        <h3 className="font-serif text-xl">Postoperative plan</h3>
        <p className="mt-1 text-sm text-muted-foreground">Enter the agreed plan, including times, units and escalation instructions where relevant. No local protocol is supplied.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">{plan.map(renderField)}</div>
    </section>
  );
}
