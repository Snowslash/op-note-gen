# Vascular surgery — clinical content contract

**23 December 2026 · Form/data and synthetic generated-text reviews approved by Sangeev**

Sangeev approved both review passes for the shared rules and each of the seven procedures in §9. Publication was separately authorised. These decisions apply to this version only; the drafting aid does not replace review of each individual note.

**Review shortcuts:** [Clinical decisions](#decisions-to-review-first) · [Amputations](#4-amputation-operative-details) · [Endarterectomies](#5-endarterectomy-operative-details) · [Completion and plan](#6-finishing-the-operation-and-recording-the-plan) · [Example notes](#7-exact-output-rules-and-a-worked-synthetic-case) · [Warnings](#8-what-blocks-a-draft-what-clears-what-only-prompts) · [Sign-off](#9-review-cases-and-sign-off)

## 1. What should appear under Vascular surgery?

One side per note. Choose the **operation performed**, not the planned operation. The picker fixes the level for TMA and each major amputation; there is no second level selector that can contradict it. The toe/ray template can record different procedures on different digits of the **same foot**.

| Picker label and note title | ID | Search terms in addition to the label |
| --- | --- | --- |
| Toe or ray amputation | `toe-ray-amputation` | toe, digit, hallux, great toe, ray, metatarsal, minor amputation |
| Transmetatarsal amputation | `transmetatarsal-amputation` | TMA, forefoot, metatarsal, minor amputation |
| Below-knee amputation | `below-knee-amputation` | BKA, below knee, transtibial, major amputation |
| Through-knee amputation | `through-knee-amputation` | through knee, knee disarticulation, major amputation |
| Above-knee amputation | `above-knee-amputation` | AKA, above knee, transfemoral, major amputation |
| Carotid endarterectomy | `carotid-endarterectomy` | CEA, carotid, endarterectomy |
| Common femoral endarterectomy | `common-femoral-endarterectomy` | CFA, CFE, CFEA, femoral, endarterectomy, femoral bifurcation |

Use `vascular-surgery` as the specialty and `vascular` as the completion profile. Category: `Lower limb amputation` for the first five and `Endarterectomy` for the last two. Search `vascular` and `vascular surgery` must find all of them. A search for `metatarsal` offers both relevant cards, never preselects one. Keep the existing specialty order and initial selection behaviour; append the new group.

**Scope limits.** Common femoral means the common femoral artery (CFA) was treated, with optional extension into the profunda femoris, the superficial femoral artery (SFA), or both. No isolated branch endarterectomy. No bilateral note, standalone metatarsal head excision, other partial-foot level, isolated debridement, stump revision/formalisation, bypass, stenting or dedicated hybrid workflow. An additional procedure can be described with its reason but does not acquire its own template. An open wound is recordable at the index operation; no later closure is presumed.

### Decisions to review first

1. **Site and level:** require a final level for each toe/ray and keep every row in all three modes. For example, `2nd toe — through proximal phalanx` and `3rd ray — distal third of metatarsal` must not become “two toes” or a TMA. Does this fit mixed cases?
2. **Wounds and samples:** record the wound at the end of the operation independently from any return-to-theatre plan. Keep tissue removed, specimens actually sent and any separately labelled margin samples distinct. Is the split in §§4–6 practical?
3. **Arterial procedures:** keep reconstruction distinct from skin closure; keep the site of plaque removal distinct from exposure or patch extent. Review the carotid completion findings and branch extension lines retained in handover (§§5, 7).
4. **Burden:** only identity, indication and findings block a draft. Review which omissions in §8 merit a prompt and which should stay silent. All fields start blank, including date/time.

## 2. Basis and limits of the draft

RCS England’s operative-record list covers procedure and team, diagnosis and findings, incision, extra procedures and reasons, altered tissue, implanted materials, closure, blood loss, complications, prophylaxis, postoperative instructions and signature (§3.5, point 7).[1] These inform the shared prompts. Identifiers, the final record and signing remain in the clinical system, not this tool.

The following National Vascular Registry (NVR) proformas are labelled **2027** and carry a December 2026 release footer.[2][3][4] They are terminology checks, not a claim about the version in use locally:

- Amputation p. 4 distinguishes side, toe(s), single ray, forefoot, trans-tibial, knee disarticulation, trans-femoral and wound closure, including left open.[2] The mixed rows and specific TMA card come from this project, not a mapping of every NVR “forefoot” entry to TMA.
- Carotid p. 3 distinguishes direct closure, patch and eversion, and records ipsilateral shunt use separately.[3] Record the actual technique, reconstruction and shunt answer independently.
- Bypass p. 5 lists common, profunda and superficial femoral arteries separately under right and left **endarterectomy**.[4] Use this distinction for extent, not as a reason to add bypass procedures.

No registry reporting, local protocol, guideline compliance or clinical validation is implied. The remaining prompts are design suggestions for clinical review. No drug, dose, pressure target, monitoring interval, loading status, investigation or follow-up is recommended or supplied. The theatre traceability record, drug chart and local clinical record remain authoritative.

## 3. Reading the field tables

- **Order:** Procedure → Core details → Operative details → Completion → Review and copy. Field order within each stage is top to bottom, following the insertion points below. Only show fields for the chosen operation.
- **Labels:** the displayed label is also the exact output label unless an exception is given. A field with no control specified is a plain multiline text box. Text fields do not supply example values. `Text` means one line. Choices separated by `·` are literal single-select values, always with an empty option. `YN` = `yes · no`; `YNA` = `yes · no · not applicable`. No implicit “other” or preset answers. Use text where variation matters. No help text beyond that quoted here and the existing safety notices.
- **Output:** `F` = full note, `P` = postoperative plan, `H` = ward handover. `FPH` means all three; `FH` excludes the plan. Every non-empty eligible field appears once in the indicated modes. Omit blank/whitespace-only fields, disabled children and empty headings; **blank is not no**. Preserve explicit `no`, `not applicable`, `none` and `nil` as entered. No clinical expansion, punctuation correction or inferred units. See §7 for layout and the empty-plan rule.
- **Dependencies:** A label beginning with `→` denotes a child, grouped under its parent. The arrow itself is never printed. Show it only for the stated answer; clear and exclude it otherwise (§8). Displayed help never becomes note text.
- **Privacy:** show “Do not enter patient-identifiable information.” Use synthetic data for review. No form data in storage, cookies, logs, URLs, network requests or analytics. Copy plain text only after the clinician has reviewed a fresh draft. The generator does not sign or file it.

### Core details — all vascular procedures

Start every output with `Procedure: {picker label}` and `Side: {side}`, then the site or extension lines in §§4–5 where applicable. Do not repeat those facts in the operation section.

| Key | Label | Control | Modes |
| --- | --- | --- | --- |
| `operationDateTime` | Operation date and time | Local date/time, never page-open time; output `DD/MM/YYYY, HH:mm` | F |
| `caseClassification` | Case classification | Elective · Non-elective | F |
| `side` | Side | Right · Left; required | FPH |
| `surgeon` | Surgeon | Text | F |
| `assistant` | Assistant | Text | F |
| `supervisingConsultant` | Supervising consultant | Text | F |
| `anaesthetic` | Anaesthetic | Text; allow combinations | F |
| `anaesthetist` | Anaesthetist | Text | F |
| `additionalTeamMembers` | Additional team members | Repeat `Team member role` (Surgeon · Assistant) and `Team member name` (Text) | F |
| `operativeDiagnosis` | Operative diagnosis | Free text | F |
| `indication` | Indication | Required free text | F |
| `findings` | Findings | Required free text | FH |

For additional team members omit nameless rows. Join the remaining entries, in row order, with `; ` on one `Additional team members:` line. Each entry is `{role}: {name}` or `Team member: {name}` if role is blank.

## 4. Amputation: operative details

Use the site rows below first for toe/ray only. Then use the common opening fields, the selected level’s fields and the common ending, in that order. Help: “Record what was removed and the wound as it was left. Enter any further procedure in the plan only if planned.”

### 4.1 Toe or ray amputation

Show an initially blank `Site 1` group with `Add site` and row-specific remove controls. One row per digit, in entry order; allow a mix of toe and ray. This draft covers digits 1–5 only. Keep at least one editable row. Help: “Use one row per digit on this foot. Record the final level, including any metatarsal resection for a ray.”

| Key within `sites[]` | Label | Control | Modes |
| --- | --- | --- | --- |
| `digit` | Digit | 1st · 2nd · 3rd · 4th · 5th | FPH |
| `kind` | Amputation type | toe · ray | FPH |
| `level` | Final level | Text; exact joint, bone level or extent | FPH |

Render one line per populated row: `Site {n}: {digit} {kind} — {level}`. Number from 1 after omitting wholly blank rows. No incomplete or duplicate digit rows (§8). Selecting `ray` does not invent a metatarsal level. No site rows on a TMA.

### 4.2 Common opening — all five amputations

| Key | Label | Control | Modes |
| --- | --- | --- | --- |
| `position` | Position | Text | F |
| `tourniquetUsed` | Tourniquet used | YNA | F |
| `tourniquetSite` | → Tourniquet site | Text if yes | F |
| `tourniquetPressure` | → Tourniquet pressure | Text if yes | F |
| `tourniquetDuration` | → Tourniquet duration | Text if yes | F |
| `incisionFlaps` | Incision / flap design | Free text | F |

### 4.3 Insert only the selected level’s fields

Each item is a separate free-text field, output in **F only**. In the level and plan lists, the arrow from a key to its label is a mapping, not a dependency. These labels ask for details; they do not assert that a flap, disarticulation, named nerve technique or myodesis was performed.

| Procedure | Fields in order: key → label |
| --- | --- |
| Toe or ray amputation | `digitalDissection` → Digital dissection / tendon and vessel management; `digitalResection` → Disarticulation / bone work; `digitalDebridement` → Debridement / residual tissue findings |
| Transmetatarsal amputation | `forefootDissection` → Forefoot dissection / tendon and vessel management; `metatarsalCuts` → Metatarsal division levels / contouring; `forefootDebridement` → Debridement / residual tissue findings; `forefootCoverage` → Soft tissue coverage |
| Below-knee amputation | `vesselControl` → Vessel control; `tibialDivision` → Tibial division / shaping; `fibularDivision` → Fibular division / shaping; `nerveManagement` → Nerve management; `muscleManagement` → Muscle stabilisation / coverage |
| Through-knee amputation | `vesselControl` → Vessel control; `kneeDisarticulation` → Disarticulation details; `condylesPatella` → Femoral condyles / patella management; `nerveManagement` → Nerve management; `muscleManagement` → Muscle stabilisation / coverage |
| Above-knee amputation | `vesselControl` → Vessel control; `femoralDivision` → Femoral division / shaping; `nerveManagement` → Nerve management; `muscleManagement` → Muscle stabilisation / coverage |

### 4.4 Common ending — all five amputations

| Key | Label | Modes |
| --- | --- | --- |
| `washout` | Irrigation / washout | F |
| `tissueAssessment` | Tissue viability / perfusion at completion | FH |

No automatic “healthy margins”, “good bleeding” or “viable flap”. Wound state, specimens, dressing and plan are in §6, not repeated here.

## 5. Endarterectomy: operative details

For **common femoral only**, begin with the extent fields below. For both operations continue with the opening, the relevant procedure-specific sequence and the arterial repair fields. Record actions separately from results. All timings, doses, units and observations are entered by the clinician; do not calculate durations, interpret waveforms or infer success.

### 5.1 Common femoral endarterectomy: extent in the note header

Help: “Record where endarterectomy extended, not which arteries were exposed, clamped or included in the patch.” The two answers are independent. Do not preselect `no` or use a single “CFA only” switch.

| Key | Label | Control | Modes |
| --- | --- | --- | --- |
| `profundaExtension` | Endarterectomy extended into profunda femoris | YN | FPH |
| `profundaExtent` | → Profunda extent | Text if yes | FH |
| `sfaExtension` | Endarterectomy extended into superficial femoral artery | YN | FPH |
| `sfaExtent` | → Superficial femoral extent | Text if yes | FH |

An explicit `no` concerns **endarterectomy extension alone**. It does not assert that there was no reconstruction of that branch. If both answers are blank, show neither line; never add “confined to CFA”.

### 5.2 Opening — both operations

| Key | Label | Modes |
| --- | --- | --- |
| `position` | Position | F |
| `incisionExposure` | Incision / exposure | F |
| `arterialControl` | Arteries controlled | F |
| `anticoagulation` | Intraoperative anticoagulation / monitoring | F |
| `clamping` | Clamping / clamp times | F |

### 5.3 Carotid endarterectomy only

Help: “Separate intraoperative cerebral monitoring from neurological findings at completion and the postoperative monitoring plan.”

| Key | Label | Control | Modes |
| --- | --- | --- | --- |
| `cerebralMonitoring` | Cerebral monitoring / observations | Free text | F |
| `shuntUsed` | Carotid shunt used | YN | F |
| `shuntDetails` | → Shunt details | Free text if yes | F |
| `carotidTechnique` | Carotid endarterectomy technique | Free text, including conventional, eversion or variation as performed | F |
| `carotidPlaque` | Plaque extent / endarterectomy endpoints | Free text | F |
| `carotidEndpointWork` | Endpoint management | Free text | F |
| `nerveFindings` | Cranial nerve observations | Free text | F |

No default direct closure, patch, shunt, nerve identification or intact neurology. Do not derive the reconstruction from the technique or vice versa.

### 5.4 Common femoral endarterectomy only

| Key | Label | Modes |
| --- | --- | --- |
| `femoralArteriotomy` | Arteriotomy / extent | F |
| `femoralPlaque` | Plaque removal / endarterectomy endpoints | F |
| `femoralEndpointWork` | Endpoint management | F |
| `branchReconstruction` | Branch reconstruction / profundaplasty details | F |

No branch reconstruction is generated from an extension answer. Record the anatomical reach of the arteriotomy here, not as a substitute for §5.1.

### 5.5 Repair and completion assessment — both operations

| Key | Label | Control | Modes |
| --- | --- | --- | --- |
| `arterialRepair` | Arterial closure / reconstruction | Free text, including reimplantation if applicable | F |
| `patchUsed` | Patch used | YN | F |
| `patchMaterial` | → Patch material / source | Free text if yes | F |
| `patchIdentifier` | → Patch product / lot / serial / reference | Free text if yes | F |
| `flowRestoration` | Flushing / de-airing / restoration of flow | Free text | F |
| `completionAssessment` | Completion assessment / result | Free text; method and actual observations | FH |
| `reversal` | Anticoagulation reversal | Free text | F |
| `neurology` | Neurological status at completion | Carotid only, free text | FH |
| `distalPerfusion` | Distal pulses / Doppler signals at completion | Common femoral only, free text; include site | FH |

Patch help: “Enter the material and available identifiers. If an identifier does not apply, say so. Verify against the theatre record.” Keep `patchUsed` as the sole structured patch answer. A `no` does not select a repair technique. Do not label a temporary shunt as a retained implant. Avoid repeating a distal signal in the general assessment. Free text is not parsed for contradictions; the clinician reviews the repair narrative alongside the structured answers.

## 6. Finishing the operation and recording the plan

### 6.1 Last fields on Operative details — all procedures

| Key | Label | Control | Modes |
| --- | --- | --- | --- |
| `additionalOperativeDetails` | Additional operative details | Free text | F |
| `additionalProcedurePerformed` | Additional procedure performed | YN | F |
| `additionalProcedureDetails` | → Additional procedure | Free text if yes | FH |
| `additionalProcedureReason` | → Reason for additional procedure | Free text if yes | F |

### 6.2 Completion — observations, not future instructions

| Key | Label | Control / scope | Modes |
| --- | --- | --- | --- |
| `tissueDetails` | Tissue removed, added or altered | All | F |
| `specimensOrSamples` | Specimens / samples sent | All; site and destination in free text | F |
| `marginSamples` | Separately labelled margin samples sent | Amputations only | F |
| `otherMaterials` | Other implanted materials / identifiers | All; exclude patch already recorded | F |
| `bloodLoss` | Estimated blood loss | Text including units | F |
| `complications` | Complications | All | FH |
| `haemostasisDetails` | Haemostasis | All | F |
| `drainStatus` | Drain placed | YN | FH |
| `drainDetails` | → Drain type / location | If yes; free text, no abdominal presets | FH |
| `woundState` | Wound at completion | Closed · Partially closed · Left open | FH |
| `closureDetails` | → Wound closure technique | Closed or Partially closed | F |
| `openWoundDetails` | → Open wound management | Left open or Partially closed | FH |
| `dressing` | Dressing applied | All | FH |

Sample help: “Record only samples actually sent. Identify the source of each specimen and any separate margin sample.” Do not infer histology, microbiology, a clean margin or a result from tissue removal. An open wound does not imply infection, packing, negative pressure therapy or a booked return. Arterial repair is not wound closure.

### 6.3 Completion — postoperative plan

**All these fields are free text, FPH.** Show the common start, exactly one applicable set of extra fields, then the common finish. Keep the immediate findings above separate from instructions for subsequent observations. Help: “Enter the agreed plan, including times, units and escalation instructions where relevant. No local protocol is supplied.”

| Applies to | Fields in order: key → label |
| --- | --- |
| All: start | `destination` → Postoperative destination; `antibioticProphylaxis` → Antibiotic prophylaxis; `dvtProphylaxis` → DVT prophylaxis; `analgesia` → Analgesia plan |
| Toe/ray or TMA | `footChecks` → Foot / wound observations; `offloading` → Weight-bearing / offloading; `sampleReview` → Sample review / antibiotic treatment plan; `furtherSurgery` → Further surgery / wound review plan |
| Below-, through- or above-knee | `stumpChecks` → Stump observations; `rehabilitation` → Positioning / mobilisation / rehabilitation; `furtherSurgery` → Further surgery / wound review plan |
| Carotid | `neuroChecks` → Neurological observations; `bpPlan` → Blood pressure plan; `neckChecks` → Neck / airway observations; `antithromboticPlan` → Antiplatelet / anticoagulation plan |
| Common femoral | `limbChecks` → Limb perfusion observations; `groinChecks` → Groin observations; `antithromboticPlan` → Antiplatelet / anticoagulation plan; `mobilisation` → Mobilisation plan |
| All: finish | `woundCare` → Wound / dressing care; `drainPlan` → Drain plan (only if drain placed = yes); `followUp` → Follow-up; `postOpPlan` → Other postoperative instructions |

Never carry intraoperative anticoagulation into the antithrombotic plan, a recorded pressure into a target, or a dressing already applied into a future order. Do not copy one prophylaxis field into another.

## 7. Exact output rules and a worked synthetic case

Use plain `Label: value` lines, trimming outer whitespace only and preserving internal line breaks. No list markers except the site numbering in §4.1. Keep table order within each block. Separate lines by one newline and non-empty blocks by one blank line; no leading or trailing newline.

| Mode | Blocks in order |
| --- | --- |
| Full note (`full`) | Identity (procedure, side, then sites or extension lines); remaining core details; `Operation:` on its own line then the applicable fields from §4 or §5 (excluding identity), then §6.1; §6.2; `Post-operative plan:` on its own line then §6.3. Omit the operation or plan block if empty. |
| Postoperative plan (`postOp`) | Identity with P fields only; §6.3 without a heading. If no plan fields are entered use the existing literal `Post-operative plan: no plan details entered.` as the second block. Never treat operative findings as a plan. |
| Ward handover (`handover`) | Identity with H fields; `Findings` followed by applicable H observations from §§4–6.2 as one block; §6.3 without a heading. Do not insert material identifiers or operative timing fields into handover. |

**Synthetic example, authored for review, not generated by the app.** Only the values shown were entered. In particular, the ray level belongs to the third digit, the wound was left open and a separate margin sample is not assumed. These are example entries, not suggested care.

**Full note**

```text
Procedure: Toe or ray amputation
Side: Left
Site 1: 2nd toe — through proximal phalanx
Site 2: 3rd ray — distal third of metatarsal

Operation date and time: 12/10/2026, 09:30
Indication: Non-healing wounds of digits 2 and 3
Findings: Exposed bone at the base of the third toe

Operation:
Incision / flap design: Separate incisions around the second and third toes
Disarticulation / bone work: Third metatarsal divided with a saw

Specimens / samples sent: Third metatarsal bone to microbiology
Complications: none
Drain placed: no
Wound at completion: Left open
Open wound management: Saline gauze packing

Post-operative plan:
Weight-bearing / offloading: Heel weight-bearing in offloading shoe
Further surgery / wound review plan: Vascular team to review wound tomorrow
```

**Postoperative plan**

```text
Procedure: Toe or ray amputation
Side: Left
Site 1: 2nd toe — through proximal phalanx
Site 2: 3rd ray — distal third of metatarsal

Weight-bearing / offloading: Heel weight-bearing in offloading shoe
Further surgery / wound review plan: Vascular team to review wound tomorrow
```

**Ward handover**

```text
Procedure: Toe or ray amputation
Side: Left
Site 1: 2nd toe — through proximal phalanx
Site 2: 3rd ray — distal third of metatarsal

Findings: Exposed bone at the base of the third toe
Complications: none
Drain placed: no
Wound at completion: Left open
Open wound management: Saline gauze packing

Weight-bearing / offloading: Heel weight-bearing in offloading shoe
Further surgery / wound review plan: Vascular team to review wound tomorrow
```

**Common femoral contrast — identity block only.** With profunda extension `yes`, extent `To first branch`, and SFA extension unanswered, the full note and handover start as follows. The plan omits the last line. Changing profunda extension to `no` removes its extent, leaving only the explicit negative answer after side.

```text
Procedure: Common femoral endarterectomy
Side: Right
Endarterectomy extended into profunda femoris: yes
Profunda extent: To first branch
```

**Carotid contrast — synthetic handover.** A recorded observation is not an instruction. In this example the only postoperative entry is the neurological observation plan. An unentered blood pressure plan, unentered neck observations and blank complications must stay absent, not become normal results or local targets.

```text
Procedure: Carotid endarterectomy
Side: Right

Findings: Focal plaque at the internal carotid origin
Neurological status at completion: Moving all four limbs; speech not assessed

Neurological observations: Repeat assessment on arrival in recovery
```

## 8. What blocks a draft, what clears, what only prompts?

### Blocking validation — documentation requirements, not treatment judgements

Run on leaving the relevant stage and again before generating **any** mode. On failure, return to the earliest affected stage, associate the error with the field or row and focus the first error. Do not offer an old draft for copying. Check whitespace and allowed values, not the clinical interpretation of free text.

| Stage | Trigger | Exact message |
| --- | --- | --- |
| Core details | Missing / invalid side | Side is required. |
| Core details | Blank indication | Indication is required. |
| Core details | Blank findings | Findings are required. |
| Operative details: toe/ray | No populated site | Enter at least one toe or ray and its final level. |
| Operative details: toe/ray | Any non-empty row missing a valid digit, type or level | Complete the digit, amputation type and final level for this site, or remove it. |
| Operative details: toe/ray | Same valid digit in more than one row | Record the final procedure for this digit in one row. |

### Visibility and clearing matrix

For each row, keep the child only while the condition is true. On loss of eligibility clear the input **and** any UI-only choice or custom state immediately. Returning to the old answer must not restore it. Generation and warning functions independently test procedure and parent even for directly constructed inputs containing stale children.

| Condition | Children retained only in this state |
| --- | --- |
| Amputation and `tourniquetUsed = yes` | `tourniquetSite`, `tourniquetPressure`, `tourniquetDuration` |
| Carotid and `shuntUsed = yes` | `shuntDetails` |
| CFA and `profundaExtension = yes` | `profundaExtent` only; leave SFA answer untouched |
| CFA and `sfaExtension = yes` | `sfaExtent` only; leave profunda answer untouched |
| Endarterectomy and `patchUsed = yes` | `patchMaterial`, `patchIdentifier` |
| `additionalProcedurePerformed = yes` | `additionalProcedureDetails`, `additionalProcedureReason` |
| `drainStatus = yes` | `drainDetails`, `drainPlan` |
| `woundState = Closed` or `Partially closed` | `closureDetails` |
| `woundState = Left open` or `Partially closed` | `openWoundDetails` |

Additional safeguards:

- Site rows have stable internal IDs, never printed. Changing an already selected digit or type clears that row’s level, not another row’s. Removing a row deletes it; output follows the remaining visual order. Give each control a unique accessible name including the row number.
- On a change from an already recorded side with entered site, operative or completion details, ask “Change side and clear site, operative and completion details?” Cancel keeps the original side and values. Confirm clears those details, including all plan fields, and resets the draft. Return to Core details. Retain other core fields and show “Recheck the side in the indication, diagnosis and findings.” Never rewrite free text. Initial side selection does not clear data.
- Switching procedures replaces the entire input and UI state, clears draft/review/errors and resets mode. No cross-level reuse, even between major amputations. Every committed edit, including add/remove, and every mode change revokes review and copy until regeneration and renewed confirmation. If clipboard access fails, keep the reviewed draft visible with the existing manual-copy fallback.

### Advisory warnings — exact order, separate from the text

Evaluate once per valid case, irrespective of mode. Emit one message per matching row in this order. Do not repeat, block copying on a warning alone, include warnings in output or recommend treatment. No other blank fields trigger warnings. A free-text field is checked for presence only, not completeness. In particular a blank or negative shunt, tourniquet or extension answer alone is silent.

| Trigger | Exact message |
| --- | --- |
| No operation date/time | Operation date and time not entered. |
| No non-empty operation block in the full note | No operative details entered beyond the procedure and site. |
| Tourniquet yes, any of site, pressure or duration missing | Tourniquet use recorded without complete site, pressure and duration details. |
| Carotid shunt yes, no details | Shunt use recorded without details. |
| Patch yes, no material | Patch use recorded without material or source. |
| Patch yes, no identifier | Patch identifier not entered. Check the theatre record or state if not applicable. |
| Additional procedure yes, details or reason missing | Additional procedure recorded. Check the procedure details and reason. |
| No complications entry | Complications not recorded. Enter the finding or explicitly state none if accurate. |
| Drain yes, no details | Drain details not entered. |
| Wound state blank | Wound state at completion not recorded. |
| Closed or partially closed, no closure technique | Wound closure technique not recorded. |
| Left open or partially closed, no open wound details | Open wound management not recorded. |
| No eligible plan fields entered | No postoperative instructions entered. |

For the mixed toe/ray example in §7 there are no warnings. For a carotid case with `shuntUsed = no`, a stale shunt description and `patchUsed = yes` with no material or identifier, suppress the shunt description and its warning; show the two patch warnings in the order above. Never infer “no complications” from an empty box.

## 9. Review cases and sign-off

Reviewed version: `app-DOjeLPdL.js` (SHA-256 `fcd6e4f1b0610789dcf4f5f125c63c227dce1b0e5d9b1ff281b1679e8522d1f1`) on the baseline in §10. The review pack contained 17 synthetic cases, each with a full note, postoperative plan, handover and separate advisories. The 14 locked examples are in `tests/fixtures/vascular/cases.json`; the extra cases cover team and drain details, SFA-only extension and unanswered extensions.

**Pass A:** review the shared fields, each applicable family block and each named procedure, including labels, choices, ordering, missing data, omissions, dependencies, errors and advisories. Record any amendments against the relevant section. Shared approval does not approve a procedure.

**Pass B:** for each procedure inspect at least the two synthetic cases below as literal full notes, plans and handovers. Include the separate warnings. The independently authored literal expectations are in `tests/fixtures/vascular/cases.json`. Passing the software checks does not replace clinical review. Record the exact version, reviewer and date when each pass is explicitly accepted.

| Contract | Synthetic case A | Synthetic case B / failure to exclude | Form/data | Generated text | Reviewer / date |
| --- | --- | --- | --- | --- | --- |
| Shared vascular rules | Fully populated team, drain and plan | Required fields only; no default time, negative findings, treatment or plan | Approved | Approved | Sangeev · 23 December 2026 |
| Toe or ray amputation | Mixed toe and ray, §7 | Single hallux disarticulation; remove a former ray, no retained level | Approved | Approved | Sangeev · 23 December 2026 |
| Transmetatarsal amputation | Different metatarsal cuts and flap coverage | Wound partially closed; preserve both wound fields, no digit rows | Approved | Approved | Sangeev · 23 December 2026 |
| Below-knee amputation | Different tibial and fibular levels, tourniquet used | Open stump, tourniquet changed to no, no old details or inferred next stage | Approved | Approved | Sangeev · 23 December 2026 |
| Through-knee amputation | Disarticulation with patella details | Condyle and patella fields blank; no assumed bone cuts or preservation | Approved | Approved | Sangeev · 23 December 2026 |
| Above-knee amputation | Femoral level and recorded muscle management | No tourniquet answer, no nerve details; no invented technique or lower-level fields | Approved | Approved | Sangeev · 23 December 2026 |
| Carotid endarterectomy | Conventional, shunt and patch with identifier | Eversion, explicit no shunt or patch; no stale device details or assumed neurological result | Approved | Approved | Sangeev · 23 December 2026 |
| Common femoral endarterectomy | Both extensions, patch, distal signals | CFA with documented profunda extension as in §7; blank SFA is not no. Also check SFA alone and neither extension | Approved | Approved | Sangeev · 23 December 2026 |

## 10. Engineering and verification

Original preview based on `d5d2d6e6851cbb380c540f299b8d237d932f0b62`. Release candidate integrated on `7bb839d1530351a645fc242e9a619f70f1401826`, the pre-release rollback point. Preserve `legacy-v1/` and the locked literals. If rollback is needed after publication, revert the release commit through the normal gated deployment path and verify both origins.

1. **Local implementation:** the seven ordered definitions in `src/domain/procedures/vascular/` share family-specific fields, not clinical defaults. The same keys determine blank state, conditional visibility and eligible output lines. The toe/ray workflow has stable repeatable rows. Use the cases in §9 to check each procedure.
2. **Route by procedure, not field presence.** Use typed procedure IDs and registry profiles rather than treating the presence of side or classification as identifying T&O. Keep `SharedProcedureInput`; do not route vascular cases through general abdominal or orthopaedic completion, validation or warnings.
3. **Wire and test together.** Update `src/domain/types.ts`, exports, registry, procedure modules/dispatch, pure generation/validation/warnings, picker, blank state, form definitions, core/operative/completion components and stage error routing. The existing single-equality visibility rule cannot alone express both partially closed branches. Exercise the two predicates explicitly. Ensure `tests/domain/domain.test.ts` actually loads the new domain tests; check exhaustive lists, UI-to-state coverage, search aliases and row IDs. Update README and supported scope only with the authorised change.
4. **Prove behaviour.** Store independently authored literal outputs for all modes and exact warning order. Check all combinations of branch answers, all wound-state transitions including blank, stale direct inputs for every child, duplicate/incomplete/removed site rows, side-change cancellation and confirmation, and switches between specialties. Confirm each shared line occurs once. Protect existing general surgery and T&O outputs and warning order. Exercise invalid generation from Review, hostile text as plain text, privacy, keyboard/labels, accessible multiple rows, stale review/copy, mode changes and clipboard failure.
5. **Verify and separate release.** Run `npm run check`, inspect the diff and verify synthetic desktop and real narrow-viewport journeys without overflow or console errors. Preserve self-hosted assets, theme-only persistence and CSP `connect-src 'none'`. Complete pass B and preview review. For a separately authorised release follow `AGENTS.md` and `README.md`, including `npm run check:pages`, a recorded rollback point and explicit approval before any push or merge to `main`. A subsequent release requires fresh authorisation.

## Sources

[1] https://www.rcseng.ac.uk/standards-and-research/good-surgical-practice/domain-3 — RCS England — Good Surgical Practice, §3.5, point 7: operative notes
[2] https://www.vsqip.org.uk/wp-content/uploads/2026/12/Amputation-Proforma_2027.pdf — National Vascular Registry — Amputation proforma (labelled 2027)
[3] https://www.vsqip.org.uk/wp-content/uploads/2026/12/Carotid-Proforma_2027.pdf — National Vascular Registry — Carotid proforma (labelled 2027)
[4] https://www.vsqip.org.uk/wp-content/uploads/2026/12/Bypass-Proforma_2027.pdf — National Vascular Registry — Bypass proforma (labelled 2027)
