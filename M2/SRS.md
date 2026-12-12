# MakerLoan Software Requirements Specification

**Milestone 2 · Iteration 2 · Youssef Mahmoud Hossny**

## Purpose and scope

MakerLoan gives borrowers visibility into equipment availability and gives loan desk assistants a record of equipment custody, reservations, safety clearance, and returns. The makerspace manager can review completed loans by return date and equipment category. This iteration models the workflows in a browser prototype using fictional inventory and borrowers. University sign-in, finance register integration, lecturer-specific allocations, notifications, procurement, and repair scheduling are outside this iteration.

## Stakeholders

Borrowers search for equipment and reserve items. Loan desk assistants verify clearance and record handovers and returns. The makerspace manager needs visibility into completed loans and return conditions. The occupational safety officer supplies the clearance policy. University IT and Finance are stakeholders for future identity and asset integration.

## Features

| ID | Feature | Case goals |
|---|---|---|
| F1 | Equipment catalog and availability | BG1, BG2 |
| F2 | Borrower reservations | BG2 |
| F3 | Desk checkout and safety clearance | BG1, BG4 |
| F4 | Desk returns and condition recording | BG1 |
| F6 | Completed-loan reports | BG1 |

## Requirements and traceability

FR denotes a functional requirement, NFR a non-functional requirement, and C a constraint.

R01 (FR, F1): The catalog shall display each equipment item's ID, name, category, condition, use location policy, and current availability status.

- Case basis — BG1, BG2; equipment catalog
- Prototype verification — Open Borrower catalog and inspect the cordless drill card.

R02 (FR, F1): When a borrower enters a search term, the catalog shall display only equipment whose ID, name, or category contains that term, ignoring letter case.

- Case basis — BG2; equipment availability
- Prototype verification — Search for `CAMERA`, `AV-02`, and `Photography` separately. Each query lists the camera.

R03 (NFR, F1): The catalog shall communicate every availability state using a visible text label that remains readable with colors disabled.

- Case basis — BG2; checking availability before visiting
- Prototype verification — Disable page colors and verify that the status badge still says Available, Reserved, On loan, or Unavailable as applicable.

R04 (FR, F2): The system shall let a borrower reserve an available item for immediate pickup.

- Case basis — BG2; reservations
- Prototype verification — Reserve the camera as Alex and verify the status becomes Reserved.

R05 (C, F2): An equipment item shall have at most one active reservation at a time.

- Case basis — BG2; reservation policy selected for Itr1
- Prototype verification — Reserve the camera as Alex, switch to Sam, and verify that Sam cannot reserve the same item.

R06 (FR, F2): The system shall let the reservation holder cancel the active reservation and release the item for reservation.

- Case basis — BG2; reservations
- Prototype verification — As Alex, cancel Alex's camera reservation and verify that the item is available to Sam.

R07 (FR, F3): The loan desk shall record a checkout against the selected borrower for an available item or against the reservation holder for a reserved item.

- Case basis — BG1; desk handover
- Prototype verification — Check out a free item as Sam and a reserved item held by Alex. Verify the displayed responsible borrower in each case.

R08 (C, F3): The loan desk shall block checkout of an item that requires a safety briefing unless the borrower has a recorded clearance for that item.

- Case basis — BG4; safety briefing
- Prototype verification — Attempt to check out the VR headset as Sam, then as Alex. Verify rejection and success respectively.

[modified] R09 (FR, F3): At checkout, the loan desk shall set the due time to 168 hours after handover for take-home equipment and two hours after handover for on-site equipment.

- Case basis — BG1; desk handover and loan periods
- Prototype verification — Check out the camera and the drill as Alex and compare the displayed due times to checkout time.

R10 (FR, F4): When a desk assistant confirms a valid return, the system shall close the active loan and record the return time.

- Case basis — BG1; desk check-in
- Prototype verification — Return a checked-out item and verify its active loan no longer appears. Inspect the stored loan's return timestamp.

R11 (FR, F4): The loan desk shall require the assistant to record the return condition as Good, Worn, or Damaged before completing check-in.

- Case basis — BG1; item condition
- Prototype verification — Try to submit check-in without a condition, then choose Worn and verify it is recorded on the catalog card.

R12 (C, F4): Equipment recorded as Damaged shall be unavailable for reservation and checkout.

- Case basis — BG1; recording item condition; Itr1 damage policy
- Prototype verification — Return the drill as Damaged and verify its Unavailable status and absence of reservation and checkout actions.

[deleted] R13 (FR, F5): The overdue view shall show only active loans whose due time has passed.

- Case basis — BG3; overdue handling
- Itr1 verification — Compare an ordinary checkout with the seeded overdue laptop. Only the laptop appears in the overdue view.

[deleted] R14 (FR, F5): The overdue view shall show the equipment ID, responsible borrower, due time, and elapsed time past due for each overdue loan.

- Case basis — BG1, BG3; overdue follow-up
- Itr1 verification — Open Overdue loans and inspect the laptop card for those four fields.

[deleted] R15 (FR, F5): After staff check in an overdue item, the system shall remove that loan from the overdue view.

- Case basis — BG3; resolution of overdue loans
- Itr1 verification — Return the seeded laptop from the overdue view and verify the card disappears.

[new] R16 (FR, F6): The system shall display a completed-loan report whose rows contain the equipment ID, category, borrower, checkout time, return time, and return condition of each completed loan.

- Case basis — BG1 and manager reporting in the case scope hints.
- Prototype verification — Check out and return AV-02 as Worn, then open Manager report and verify the six fields. An open checkout has no report row.

[new] R17 (FR, F6): The report shall let the manager restrict rows to an inclusive range of local calendar dates based on return time.

- Case basis — BG1 and manager reporting in the case scope hints.
- Prototype verification — Set both dates to the date of the return and verify it appears. Move the range to a later date and verify it is excluded.

[new] R18 (FR, F6): The report shall let the manager restrict rows to a selected equipment category.

- Case basis — BG1 and manager reporting in the case scope hints.
- Prototype verification — Select Photography and verify that only Photography rows appear within the selected date range.

[new] R19 (FR, F6): The report shall display the count of completed loans in the current result set.

- Case basis — BG1 and manager reporting in the case scope hints.
- Prototype verification — Apply filters that match one returned loan, then filters that match none, and verify totals of 1 and 0.

[new] R20 (FR, F6): The report shall display a count for each return condition (Good, Worn and Damaged) within the current result set.

- Case basis — BG1 and manager reporting in the case scope hints.
- Prototype verification — Return two items as Worn and Damaged, then verify counts of 0 Good, 1 Worn and 1 Damaged when both match.

## Assumptions and boundaries

- A reservation holds a single inventory unit until the borrower cancels it or the desk hands it over. This iteration uses immediate pickup reservations.
- The demo uses six inventory units, two simulated borrowers, and seeded safety clearances for selected items.
- Return dates use the browser’s local time zone. Empty date inputs leave that end of the range open.
- The dedicated overdue workflow (F5) was retired in this iteration. Due times remain part of checkout records. The completed-loan report supports the case’s separate manager reporting need.
- The prototype stores data locally in the browser. Role switching and identity are simulated.

## Source

German International University, INCS508 Requirements Engineering, Winter 2026, *Case Study: MakerLoan*, pages 1–3.
