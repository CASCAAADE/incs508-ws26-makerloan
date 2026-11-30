# MakerLoan Software Requirements Specification

**Milestone 1 · Iteration 1 · Youssef Mahmoud Hossny**

## Purpose and scope

MakerLoan gives borrowers visibility into equipment availability and gives loan desk assistants a record of equipment custody, reservations, safety clearance, and returns. This iteration models the workflows in a browser prototype using fictional inventory and borrowers. University sign-in, finance register integration, lecturer-specific allocations, notifications, procurement, and repair scheduling are outside this iteration.

## Stakeholders

Borrowers search for equipment and reserve items. Loan desk assistants verify clearance and record handovers and returns. The makerspace manager needs visibility into inventory and overdue items. The occupational safety officer supplies the clearance policy. University IT and Finance are stakeholders for future identity and asset integration.

## Features

| ID | Feature | Case goals |
|---|---|---|
| F1 | Equipment catalog and availability | BG1, BG2 |
| F2 | Borrower reservations | BG2 |
| F3 | Desk checkout and safety clearance | BG1, BG4 |
| F4 | Desk returns and condition recording | BG1 |
| F5 | Overdue loan tracking | BG3 |

## Requirements and traceability

FR denotes a functional requirement, NFR a non-functional requirement, and C a constraint. The last column describes how to verify the requirement in the prototype.

| ID | Type | Feature | Specification | Case basis | Prototype verification |
|---|---|---|---|---|---|
| R01 | FR | F1 | The catalog shall display each equipment item's ID, name, category, condition, use location policy, and current availability status. | BG1, BG2; equipment catalog | Open Borrower catalog and inspect the cordless drill card. |
| R02 | FR | F1 | When a borrower enters a search term, the catalog shall display only equipment whose ID, name, or category contains that term, ignoring letter case. | BG2; equipment availability | Search for `CAMERA`, `AV-02`, and `Photography` separately. Each query lists the camera. |
| R03 | NFR | F1 | The catalog shall communicate every availability state using a visible text label that remains readable with colors disabled. | BG2; checking availability before visiting | Disable page colors and verify that the status badge still says Available, Reserved, On loan, Overdue, or Unavailable as applicable. |
| R04 | FR | F2 | The system shall let a borrower reserve an available item for immediate pickup. | BG2; reservations | Reserve the camera as Alex and verify the status becomes Reserved. |
| R05 | C | F2 | An equipment item shall have at most one active reservation at a time. | BG2; reservation policy selected for Itr1 | Reserve the camera as Alex, switch to Sam, and verify that Sam cannot reserve the same item. |
| R06 | FR | F2 | The system shall let the reservation holder cancel the active reservation and release the item for reservation. | BG2; reservations | As Alex, cancel Alex's camera reservation and verify that the item is available to Sam. |
| R07 | FR | F3 | The loan desk shall record a checkout against the selected borrower for an available item or against the reservation holder for a reserved item. | BG1; desk handover | Check out a free item as Sam and a reserved item held by Alex. Verify the displayed responsible borrower in each case. |
| R08 | C | F3 | The loan desk shall block checkout of an item that requires a safety briefing unless the borrower has a recorded clearance for that item. | BG4; safety briefing | Attempt to check out the VR headset as Sam, then as Alex. Verify rejection and success respectively. |
| R09 | FR | F3 | At checkout, the loan desk shall set the due time to seven days after handover for take-home equipment and two hours after handover for on-site equipment. | BG1, BG3; Itr1 loan periods | Check out the camera and the drill as Alex and compare the displayed due times to checkout time. |
| R10 | FR | F4 | When a desk assistant confirms a valid return, the system shall close the active loan and record the return time. | BG1; desk check-in | Return a checked-out item and verify its active loan no longer appears. Inspect the stored loan's return timestamp. |
| R11 | FR | F4 | The loan desk shall require the assistant to record the return condition as Good, Worn, or Damaged before completing check-in. | BG1; item condition | Try to submit check-in without a condition, then choose Worn and verify it is recorded on the catalog card. |
| R12 | C | F4 | Equipment recorded as Damaged shall be unavailable for reservation and checkout. | BG1; recording item condition; Itr1 damage policy | Return the drill as Damaged and verify its Unavailable status and absence of reservation and checkout actions. |
| R13 | FR | F5 | The overdue view shall show only active loans whose due time has passed. | BG3; overdue handling | Compare an ordinary checkout with the seeded overdue laptop. Only the laptop appears in the overdue view. |
| R14 | FR | F5 | The overdue view shall show the equipment ID, responsible borrower, due time, and elapsed time past due for each overdue loan. | BG1, BG3; overdue follow-up | Open Overdue loans and inspect the laptop card for those four fields. |
| R15 | FR | F5 | After staff check in an overdue item, the system shall remove that loan from the overdue view. | BG3; resolution of overdue loans | Return the seeded laptop from the overdue view and verify the card disappears. |

## Assumptions and boundaries

- A reservation holds a single inventory unit until the borrower cancels it or the desk hands it over. This iteration uses immediate pickup reservations.
- The demo uses six inventory units, two simulated borrowers, and seeded safety clearances for selected items.
- Overdue means an open loan's due time is earlier than the current time when the view is evaluated. Desk assistants follow up using the overdue view.
- The prototype stores data locally in the browser. Role switching and identity are simulated.

## Source

German International University, INCS508 Requirements Engineering, Winter 2026, *Case Study: MakerLoan*, pages 1–3.
