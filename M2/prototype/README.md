# Run and demonstrate MakerLoan

Open `index.html` in a browser. For a stable storage origin, run `python -m http.server 8000` in this folder and open `http://localhost:8000`. The demo uses fictional data and simulated roles.

1. Find the camera in Borrower catalog and reserve it as Alex. At Loan desk, check it out and return it as Worn.
2. Open Manager report. Verify the camera row and Worn count. Filter by Photography and by today's return date. Change the dates or category to see the empty result.
3. At Loan desk, try checking out the VR headset as Sam and then as Alex. Return it as Damaged and verify it shows as Unavailable.
4. Return to Manager report and clear its filters to verify both completed loans.

See the [SRS](../SRS.md#requirements-and-traceability) for verification steps. When Milestone 1 storage is accessible on the same browser origin, Milestone 2 can load it and saves subsequent changes under its own storage key.
