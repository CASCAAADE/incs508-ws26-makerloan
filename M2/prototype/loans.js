(function (root) {
  "use strict";
  const items = [
    { id: "EL-01", name: "Arduino starter kit", category: "Electronics", condition: "Good" },
    { id: "AV-02", name: "Mirrorless camera", category: "Photography", condition: "Good" },
    { id: "ME-03", name: "Digital multimeter", category: "Measurement", condition: "Good" },
    { id: "VR-04", name: "VR headset", category: "VR", briefing: true, condition: "Good" },
    { id: "PT-05", name: "Cordless drill", category: "Power tools", briefing: true, onsite: true, condition: "Good" },
    { id: "IT-06", name: "Workshop laptop", category: "Computing", condition: "Good" },
  ];
  const borrowers = [
    { id: "alex", name: "Alex Morgan", cleared: ["VR-04", "PT-05"] },
    { id: "sam", name: "Sam Taylor", cleared: [] },
  ];
  const DAY = 86400000;
  function seed(now) {
    return {
      items: items.map(item => ({ ...item })),
      reservations: [],
      loans: [{ itemId: "IT-06", borrowerId: "alex", outAt: now - 8 * DAY, dueAt: now - DAY }],
    };
  }
  function status(state, id) {
    const loan = state.loans.find(row => row.itemId === id && row.returnedAt === undefined);
    if (loan) return { label: "On loan", loan };
    const reservation = state.reservations.find(row => row.itemId === id);
    if (reservation) return { label: "Reserved", reservation };
    const item = state.items.find(row => row.id === id);
    return { label: item.condition === "Damaged" ? "Unavailable" : "Available" };
  }
  function act(state, action, id, borrowerId, now, condition) {
    const item = state.items.find(row => row.id === id);
    const borrower = borrowers.find(row => row.id === borrowerId);
    if (!item || !borrower) throw new Error("Select a valid item and borrower.");
    const current = status(state, id, now);
    if (action === "reserve") {
      if (current.label !== "Available") throw new Error("This item is no longer available.");
      state.reservations.push({ itemId: id, borrowerId, at: now });
    } else if (action === "cancel") {
      if (current.reservation?.borrowerId !== borrowerId) throw new Error("Only the reservation holder can cancel it.");
      state.reservations = state.reservations.filter(row => row !== current.reservation);
    } else if (action === "checkout") {
      if (item.briefing && !borrower.cleared.includes(id)) throw new Error("A safety briefing is required for this borrower.");
      if (current.label !== "Available" && current.reservation?.borrowerId !== borrowerId) {
        throw new Error("The item must be available or reserved for this borrower.");
      }
      state.loans.push({ itemId: id, borrowerId, outAt: now, dueAt: now + (item.onsite ? 2 * 3600000 : 7 * DAY) });
      state.reservations = state.reservations.filter(row => row !== current.reservation);
    } else if (action === "checkin") {
      if (!current.loan) throw new Error("No active loan exists for this item.");
      if (!["Good", "Worn", "Damaged"].includes(condition)) throw new Error("Choose a return condition.");
      current.loan.returnedAt = now;
      current.loan.returnCondition = condition;
      item.condition = condition;
    } else {
      throw new Error("Unknown desk action.");
    }
  }
  function localDate(timestamp) {
    const date = new Date(timestamp);
    const year = String(date.getFullYear()).padStart(4, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return [year, month, day].join("-");
  }

  function completedReport(state, { from, through, category }) {
    if (from && through && from > through) throw new Error("The start date must be on or before the end date.");
    const rows = [];
    const counts = { Good: 0, Worn: 0, Damaged: 0 };
    for (const loan of state.loans) {
      if (loan.returnedAt === undefined) continue;
      const date = localDate(loan.returnedAt);
      if ((from && date < from) || (through && date > through)) continue;
      const item = state.items.find(row => row.id === loan.itemId);
      if (category && item.category !== category) continue;
      rows.push({ ...loan, category: item.category });
      counts[loan.returnCondition]++;
    }
    rows.sort((a, b) => b.returnedAt - a.returnedAt);
    return { rows, counts };
  }

  const api = { borrowers, seed, status, act, completedReport };
  if (typeof module !== "undefined") module.exports = api;
  else root.MakerLoan = api;
})(globalThis);
