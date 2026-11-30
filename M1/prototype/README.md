# Run and demonstrate MakerLoan

Open `index.html` in a desktop browser. For a stable storage origin, run `python -m http.server 8000` in this folder and open `http://localhost:8000`. No build, accounts, or backend are required.

## Demo

1. Search for the camera, reserve it as Alex, then check it out at the loan desk. Verify the borrower and due time.
2. Return the camera as Worn and verify its condition updates.
3. Try checking out the VR headset as Sam, then as Alex.
4. Open Overdue loans and return the seeded laptop. Verify it disappears from the list.

See the [SRS](../SRS.md#requirements-and-traceability) for all 15 verification steps. The demo uses fictional inventory and borrowers with browser-local storage.
