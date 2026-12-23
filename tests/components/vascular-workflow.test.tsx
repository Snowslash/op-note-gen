import { fireEvent, render, screen } from "@testing-library/react";
import { vi } from "vitest";
import App from "../../src/app/App";
import { createProcedureInput } from "../../src/app/procedure-state";
import type { VascularProcedureInput } from "../../src/domain";
import cases from "../fixtures/vascular/cases.json";

const button = (name: string) => screen.getByRole("button", { name });
const click = (name: string) => fireEvent.click(button(name));
const field = (name: string) => screen.getByLabelText(name);
const change = (name: string, value: string) => fireEvent.change(field(name), { target: { value } });
const review = () => screen.getByRole("checkbox", { name: /I have reviewed/ });
function input(n: number) {
  const fixture = cases[n].input;
  return { ...createProcedureInput(fixture.procedureId as VascularProcedureInput["procedureId"]), ...fixture } as VascularProcedureInput;
}

describe("vascular workflows", () => {
  afterEach(() => vi.restoreAllMocks());

  it("requires a side, focuses the first incomplete site and blocks duplicate digits", () => {
    render(<App />);
    click("Vascular surgery");
    click("Toe or ray amputation");
    click("Next");
    expect(field("Operation date and time")).toHaveValue("");
    change("Anaesthetic", "GA + block");
    click("Next");
    expect(field("Right")).toHaveFocus();
    fireEvent.click(field("Left"));
    change("Indication", "Synthetic");
    change("Findings", "Synthetic");
    click("Next");
    click("Next");
    expect(field("Site 1 digit")).toHaveFocus();
    change("Site 1 digit", "1st");
    change("Site 1 amputation type", "toe");
    click("Next");
    expect(field("Site 1 final level")).toHaveFocus();
    change("Site 1 final level", "Joint");
    click("Add site");
    change("Site 2 digit", "1st");
    change("Site 2 amputation type", "ray");
    change("Site 2 final level", "Bone");
    click("Next");
    expect(field("Site 2 digit")).toHaveFocus();
    expect(screen.getByText("Record the final procedure for this digit in one row.")).toBeVisible();
    change("Site 2 digit", "2nd");
    expect(field("Site 2 final level")).toHaveValue("");
    expect(field("Site 1 final level")).toHaveValue("Joint");
    click("Remove site 2");
    click("Next");
    click("Next");
    click("Generate draft");
    expect(screen.getByTestId("generated-note")).toHaveTextContent("Anaesthetic: GA + block");
    expect(screen.getByTestId("generated-note")).not.toHaveTextContent("Bone");
  });

  for (const [n, fixture] of cases.entries()) {
    it(`reviews ${fixture.input.procedureId} case ${n % 2 + 1} with a fresh gate per output`, () => {
      render(<App initialStage="Review and copy" initialInput={input(n)} />);
      for (const mode of ["full", "postOp", "handover"] as const) {
        change("Output mode", mode);
        expect(review()).toBeDisabled();
        click("Generate draft");
        expect(screen.getByTestId("generated-note").textContent).toBe(fixture[mode]);
        expect(button("Copy to clipboard")).toBeDisabled();
        fireEvent.click(review());
        expect(button("Copy to clipboard")).toBeEnabled();
      }
    });
  }

  it("revalidates site identity on stage jumps and revokes review even on adding a blank row", () => {
    render(<App initialStage="Review and copy" initialInput={input(0)} />);
    click("Generate draft");
    fireEvent.click(review());
    click("Operative details");
    click("Add site");
    click("Review and copy");
    expect(review()).toBeDisabled();
    expect(button("Copy to clipboard")).toBeDisabled();
    click("Operative details");
    change("Site 1 amputation type", "ray");
    click("Review and copy");
    expect(field("Site 1 final level")).toHaveFocus();
    click("Remove site 1");
    expect(field("Site 1 final level")).toHaveValue("distal third of metatarsal");
    click("Review and copy");
    click("Generate draft");
    expect(screen.getByTestId("generated-note")).toHaveTextContent("Site 1: 3rd ray");
    expect(screen.getByTestId("generated-note")).not.toHaveTextContent("through proximal phalanx");
  });

  it("checks the earliest invalid stage before generation even with preloaded data", () => {
    const value = Object.assign(input(0), { sites: [], findings: " " });
    render(<App initialStage="Review and copy" initialInput={value} initialOutputMode="postOp" />);
    click("Generate draft");
    expect(field("Findings")).toHaveFocus();
    change("Findings", "Synthetic");
    click("Review and copy");
    expect(field("Site 1 digit")).toHaveFocus();
  });

  it("cancels or confirms changing side without rewriting core text or keeping old sites, operation, plan or draft", () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
    render(<App initialStage="Review and copy" initialInput={input(0)} />);
    click("Generate draft");
    fireEvent.click(review());
    click("Core details");
    fireEvent.click(field("Right"));
    expect(confirm).toHaveBeenCalledWith("Change side and clear site, operative and completion details?");
    expect(field("Left")).toBeChecked();
    click("Review and copy");
    expect(button("Copy to clipboard")).toBeEnabled();
    click("Core details");
    fireEvent.click(field("Right"));
    expect(screen.getByText("Recheck the side in the indication, diagnosis and findings.")).toBeVisible();
    expect(field("Indication")).toHaveValue(cases[0].input.indication);
    click("Next");
    expect(field("Site 1 digit")).toHaveValue("");
    expect(field("Incision / flap design")).toHaveValue("");
    change("Site 1 digit", "1st");
    change("Site 1 amputation type", "toe");
    change("Site 1 final level", "Joint");
    click("Next");
    expect(field("Weight-bearing / offloading")).toHaveValue("");
    expect(field("Wound at completion")).toHaveValue("");
    click("Next");
    expect(screen.queryByText(/Saline gauze packing/)).not.toBeInTheDocument();
    expect(review()).toBeDisabled();
  });

  it("clears only ineligible wound fields, both drain fields and both additional procedure fields", () => {
    render(<App initialInput={input(0)} initialStage="Operative details" />);
    change("Additional procedure performed", "yes");
    change("Additional procedure", "Extra");
    change("Reason for additional procedure", "Reason");
    change("Additional procedure performed", "no");
    change("Additional procedure performed", "yes");
    expect(field("Additional procedure")).toHaveValue("");
    expect(field("Reason for additional procedure")).toHaveValue("");
    click("Next");
    change("Wound at completion", "Partially closed");
    expect(field("Open wound management")).toHaveValue("Saline gauze packing");
    change("Wound closure technique", "Suture");
    change("Wound at completion", "Closed");
    change("Wound at completion", "Partially closed");
    expect(field("Open wound management")).toHaveValue("");
    expect(field("Wound closure technique")).toHaveValue("Suture");
    change("Wound at completion", "Left open");
    change("Wound at completion", "Closed");
    expect(field("Wound closure technique")).toHaveValue("");
    change("Drain placed", "yes");
    change("Drain type / location", "Type");
    change("Drain plan", "Review");
    change("Drain placed", "no");
    change("Drain placed", "yes");
    expect(field("Drain type / location")).toHaveValue("");
    expect(field("Drain plan")).toHaveValue("");
  });

  it("renders hostile text literally, preserves a reviewed draft on clipboard failure and resets when switching specialty", async () => {
    const hostile = "<img src=x onerror=alert(1)>";
    render(<App initialInput={{ ...input(7), findings: hostile }} initialStage="Review and copy" />);
    click("Generate draft");
    const note = screen.getByTestId("generated-note");
    expect(note).toHaveTextContent(hostile);
    expect(note.querySelector("img")).toBeNull();
    fireEvent.click(review());
    const writeText = vi.fn().mockRejectedValue(new Error("Denied"));
    const original = Object.getOwnPropertyDescriptor(navigator, "clipboard");
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    try {
      click("Copy to clipboard");
      expect(await screen.findByText(/Clipboard copy failed/)).toBeVisible();
      expect(writeText).toHaveBeenCalledWith(note.textContent);
      expect(note).toBeVisible();
    } finally {
      if (original) Object.defineProperty(navigator, "clipboard", original);
      else Reflect.deleteProperty(navigator, "clipboard");
    }
    click("Procedure");
    click("General surgery");
    click("Laparoscopic appendicectomy");
    click("Next");
    expect(field("Findings")).toHaveValue("");
    expect(screen.queryByLabelText("Left")).toBeNull();
  });

  it("retains eligible wound data only across every transition including blank", () => {
    render(<App initialInput={input(7)} initialStage="Completion" />);
    const states = ["", "Closed", "Partially closed", "Left open"];
    for (const from of states) {
      for (const to of states) {
        change("Wound at completion", "");
        change("Wound at completion", from);
        const fields = ["Wound closure technique", "Open wound management"];
        for (const label of fields) if (screen.queryByLabelText(label)) change(label, "Synthetic");
        change("Wound at completion", to);
        change("Wound at completion", "Partially closed");
        const closed = (s: string) => s === "Closed" || s === "Partially closed";
        const open = (s: string) => s === "Left open" || s === "Partially closed";
        expect(field(fields[0])).toHaveValue(closed(from) && closed(to) ? "Synthetic" : "");
        expect(field(fields[1])).toHaveValue(open(from) && open(to) ? "Synthetic" : "");
      }
    }
  });

  it("never revives hidden fields from preloaded state when the parent is first changed", () => {
    render(<App initialInput={input(11)} initialStage="Operative details" />);
    expect(screen.queryByLabelText("Shunt details")).toBeNull();
    change("Carotid shunt used", "yes");
    expect(field("Shunt details")).toHaveValue("");
    change("Patch used", "yes");
    expect(field("Patch material / source")).toHaveValue("");
  });

  it("clears patch and shunt details independently", () => {
    render(<App initialInput={input(10)} initialStage="Operative details" />);
    change("Carotid shunt used", "no");
    change("Carotid shunt used", "yes");
    expect(field("Shunt details")).toHaveValue("");
    expect(field("Patch product / lot / serial / reference")).toHaveValue("SYN-LOT-1");
    change("Patch used", "");
    change("Patch used", "yes");
    expect(field("Patch product / lot / serial / reference")).toHaveValue("");
    expect(field("Patch material / source")).toHaveValue("");
  });

  it("clears the changed branch only", () => {
    render(<App initialInput={input(12)} initialStage="Operative details" />);
    change("Endarterectomy extended into profunda femoris", "no");
    change("Endarterectomy extended into profunda femoris", "yes");
    expect(field("Profunda extent")).toHaveValue("");
    expect(field("Superficial femoral extent")).toHaveValue("Proximal 2 cm");
    change("Endarterectomy extended into superficial femoral artery", "no");
    change("Endarterectomy extended into superficial femoral artery", "yes");
    expect(field("Superficial femoral extent")).toHaveValue("");
  });

  it("clears tourniquet details and replaces the entire state on level change", () => {
    render(<App initialInput={input(4)} initialStage="Review and copy" initialOutputMode="handover" />);
    click("Generate draft");
    click("Operative details");
    change("Tourniquet used", "not applicable");
    change("Tourniquet used", "yes");
    for (const label of ["Tourniquet site", "Tourniquet pressure", "Tourniquet duration"]) expect(field(label)).toHaveValue("");
    click("Procedure");
    click("Above-knee amputation");
    click("Next");
    expect(field("Indication")).toHaveValue("");
    expect(field("Right")).not.toBeChecked();
    expect(field("Left")).not.toBeChecked();
    expect(button("Review and copy")).toBeDisabled();
  });
});
