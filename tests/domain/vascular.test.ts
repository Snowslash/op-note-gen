import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { describe, it } from "node:test";
import { createProcedureInput } from "../../src/app/procedure-state.ts";
import { PROCEDURE_DEFINITIONS, generateNote, getAdvisoryWarnings, validateProcedureInput } from "../../src/domain/index.ts";
import type { OutputMode, VascularProcedureInput } from "../../src/domain/types.ts";

type Case = Record<OutputMode, string> & { warnings: string[]; input: Partial<VascularProcedureInput> & { procedureId: VascularProcedureInput["procedureId"] } };
const cases: Case[] = createRequire(import.meta.url)("../fixtures/vascular/cases.json");
const modes = ["full", "postOp", "handover"] as const;

function input(index: number): VascularProcedureInput {
  const { input } = cases[index];
  return { ...createProcedureInput(input.procedureId), ...input } as VascularProcedureInput;
}

describe("vascular contract", () => {
  it("registers seven vascular profiles with blank state", () => {
    const ids = [...new Set(cases.map(({input}) => input.procedureId))];
    assert.equal(ids.length, 7);
    assert.deepEqual(Object.values(PROCEDURE_DEFINITIONS).filter(p => p.specialty === "vascular-surgery").map(p => p.id), ids);
    for (const id of ids) {
      const value = createProcedureInput(id);
      assert.equal(PROCEDURE_DEFINITIONS[id].completionProfile, "vascular");
      for (const [key, field] of Object.entries(value)) {
        if (key !== "procedureId" && key !== "sites" && key !== "additionalTeamMembers") assert.equal(field, "", key);
      }
      assert.deepEqual(validateProcedureInput(value).errors.slice(0, 3).map(e => e.field), ["side", "indication", "findings"]);
    }
  });

  for (const [index, fixture] of cases.entries()) {
    it(`reproduces ${fixture.input.procedureId} synthetic case ${index % 2 + 1} in every mode`, () => {
      const values = input(index);
      assert.equal(PROCEDURE_DEFINITIONS[values.procedureId]?.label, fixture.full.split("\n")[0].slice(11));
      assert.deepEqual(validateProcedureInput(values), { valid: true, errors: [] });
      for (const mode of modes) assert.equal(generateNote(values, mode), fixture[mode]);
      assert.deepEqual(getAdvisoryWarnings(values), fixture.warnings);
    });
  }

  it("keeps site identity and rejects partial, duplicate and out-of-range rows", () => {
    const values = input(0);
    if (values.procedureId !== "toe-ray-amputation") throw new Error("Wrong fixture");
    assert.equal(validateProcedureInput({ ...values, side: "Bilateral" }).errors[0]?.field, "side");
    const [a, b] = values.sites;
    const blank = { id: "blank", digit: "", kind: "", level: "  " };
    const errors = (sites: typeof values.sites) => validateProcedureInput({ ...values, sites }).errors;
    assert.equal(errors([blank])[0]?.message, "Enter at least one toe or ray and its final level.");
    for (const row of [{ ...a, digit: "6th" }, { ...a, kind: "unknown" }, { ...a, level: " " }]) {
      assert.equal(errors([b, row])[0]?.message, "Complete the digit, amputation type and final level for this site, or remove it.");
    }
    assert.equal(errors([a, { ...b, digit: a.digit }])[0]?.message, "Record the final procedure for this digit in one row.");
    assert.deepEqual(errors([a, blank, b]), []);
    assert.equal(generateNote({ ...values, sites: [blank, a, b] }), cases[0].full);
  });

  it("returns no vascular draft if a direct caller skips validation", () => {
    const value = input(0);
    if (value.procedureId !== "toe-ray-amputation") throw new Error("Wrong fixture");
    const [site] = value.sites;
    for (const invalid of [{ side: "" }, { indication: "  " }, { findings: "" }, { sites: [] }, { sites: [site, site] }]) {
      for (const mode of modes) assert.equal(generateNote({ ...value, ...invalid }, mode), "");
    }
  });

  it("keeps advice separate, ordered and driven only by eligible fields", () => {
    assert.deepEqual(getAdvisoryWarnings(input(0)), []);
    assert.deepEqual(getAdvisoryWarnings(input(7)), [
      "Operation date and time not entered.", "No operative details entered beyond the procedure and site.",
      "Complications not recorded. Enter the finding or explicitly state none if accurate.",
      "Wound state at completion not recorded.", "No postoperative instructions entered.",
    ]);
    const incomplete = Object.assign(input(10), { shuntDetails: "", patchMaterial: " ", patchIdentifier: "",
      additionalProcedurePerformed: "yes", drainStatus: "yes", woundState: "Partially closed" });
    assert.deepEqual(getAdvisoryWarnings(incomplete), [
      "Operation date and time not entered.", "Shunt use recorded without details.",
      "Patch use recorded without material or source.", "Patch identifier not entered. Check the theatre record or state if not applicable.",
      "Additional procedure recorded. Check the procedure details and reason.",
      "Complications not recorded. Enter the finding or explicitly state none if accurate.",
      "Drain details not entered.", "Wound closure technique not recorded.", "Open wound management not recorded.",
    ]);
    assert.equal(getAdvisoryWarnings(Object.assign(input(4), { tourniquetDuration: "" }))[1],
      "Tourniquet use recorded without complete site, pressure and duration details.");
  });

  it("never emits inactive dependencies or unrelated fields, even from malformed direct state", () => {
    for (const answer of ["", "no", "not applicable"]) {
      for (const n of [1, 5, 7, 9, 11, 13]) {
        const value = Object.assign(input(n), { tourniquetUsed: answer, shuntUsed: answer, patchUsed: answer,
          additionalProcedurePerformed: answer, drainStatus: answer, woundState: "", profundaExtension: answer, sfaExtension: answer });
        const dirty = Object.assign({ ...value }, { tourniquetSite: "STALE", tourniquetPressure: "STALE", tourniquetDuration: "STALE",
          shuntDetails: "STALE", patchMaterial: "STALE", patchIdentifier: "STALE", additionalProcedureDetails: "STALE",
          additionalProcedureReason: "STALE", drainDetails: "STALE", drainPlan: "STALE", closureDetails: "STALE",
          openWoundDetails: "STALE", profundaExtent: "STALE", sfaExtent: "STALE", portsUsed: "STALE", implants: [], loadingInstructions: "STALE" });
        for (const mode of modes) assert.doesNotMatch(generateNote(dirty, mode), /STALE/);
        assert.deepEqual(getAdvisoryWarnings(dirty), getAdvisoryWarnings(value));
        assert.doesNotMatch(getAdvisoryWarnings(dirty).join(" "), /[Ss]hunt|[Pp]atch|[Tt]ourniquet|Drain details|[Ii]mplant/);
      }
    }
  });

  it("does not confuse arterial exposure, extension and reconstruction", () => {
    for (const profundaExtension of ["", "yes", "no"]) {
      for (const sfaExtension of ["", "yes", "no"]) {
        const value = Object.assign(input(12), { profundaExtension, sfaExtension, branchReconstruction: "Synthetic repair" });
        for (const mode of modes) {
          const note = generateNote(value, mode);
          assert.equal(note.includes("Profunda extent:"), mode !== "postOp" && profundaExtension === "yes");
          assert.equal(note.includes("Superficial femoral extent:"), mode !== "postOp" && sfaExtension === "yes");
          assert.equal(note.includes("Endarterectomy extended into profunda"), Boolean(profundaExtension));
          assert.equal(note.includes("Endarterectomy extended into superficial"), Boolean(sfaExtension));
          assert.equal(note.includes("Synthetic repair"), mode === "full");
        }
      }
    }
  });

  it("prints entered core, team, additional work and plan once and preserves plain text", () => {
    const value = Object.assign(input(7), { caseClassification: "Elective", surgeon: "A", assistant: "B", supervisingConsultant: "C",
      anaesthetic: "GA + block", anaesthetist: "D", operativeDiagnosis: "Synthetic", additionalTeamMembers: [
        { id: "1", role: "Surgeon", name: "E" }, { id: "2", role: "Assistant", name: " " }, { id: "3", role: "", name: "F" }],
      additionalProcedurePerformed: "yes", additionalProcedureDetails: "Extra", additionalProcedureReason: "Reason",
      antibioticProphylaxis: "A", dvtProphylaxis: "B", postOpPlan: "  <b>Text</b>\nSecond line  " });
    assert.equal(generateNote(value), `Procedure: Through-knee amputation
Side: Left

Case classification: Elective
Surgeon: A
Assistant: B
Supervising consultant: C
Anaesthetic: GA + block
Anaesthetist: D
Additional team members: Surgeon: E; Team member: F
Operative diagnosis: Synthetic
Indication: Sepsis
Findings: Tissue loss

Operation:
Additional procedure performed: yes
Additional procedure: Extra
Reason for additional procedure: Reason

Post-operative plan:
Antibiotic prophylaxis: A
DVT prophylaxis: B
Other postoperative instructions: <b>Text</b>
Second line`);
  });
});
