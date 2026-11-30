"use strict";
const { borrowers, seed, status, act } = MakerLoan;
const key = "makerloan-m1-v1";
const $ = id => document.getElementById(id);
let state = seed(Date.now());
let view = "catalog";
try {
  const saved = localStorage.getItem(key);
  if (saved) state = JSON.parse(saved);
} catch {
  $("notice").textContent = "Saved demo data could not be loaded.";
}

function add(parent, tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  parent.append(node);
  return node;
}

for (const person of borrowers) {
  const option = add($("borrower"), "option", person.name);
  option.value = person.id;
}
const borrowerName = id => borrowers.find(person => person.id === id).name;
const date = timestamp => new Date(timestamp).toLocaleString();

function perform(action, itemId, borrowerId, message, condition) {
  $("notice").textContent = "";
  try {
    act(state, action, itemId, borrowerId, Date.now(), condition);
    try {
      localStorage.setItem(key, JSON.stringify(state));
      $("notice").textContent = message;
    } catch {
      $("notice").textContent = message + " Changes are available for this session only.";
    }
    render();
  } catch (error) {
    $("notice").textContent = error.message;
  }
}

function render() {
  const cards = $("cards");
  cards.replaceChildren();
  const borrowerId = $("borrower").value;
  const search = $("search").value.trim().toLowerCase();
  const filter = $("filter").value;
  const now = Date.now();
  for (const item of state.items) {
    const current = status(state, item.id, now);
    if (view === "overdue" && current.label !== "Overdue") continue;
    if (view !== "overdue" && filter !== "Any status" && filter !== current.label) continue;
    if (!`${item.name} ${item.category} ${item.id}`.toLowerCase().includes(search)) continue;
    const card = add(cards, "article", "");
    add(card, "small", item.id + " · " + item.category);
    add(card, "h3", item.name);
    const badge = add(card, "span", current.label, "badge");
    badge.dataset.state = current.label;
    add(card, "p", [item.onsite ? "In makerspace only" : "Take-home allowed", item.briefing ? "Safety briefing required" : "", item.condition].filter(Boolean).join(" · "));
    if (current.loan) {
      add(card, "p", "Due " + date(current.loan.dueAt));
      if (view !== "catalog") {
        add(card, "p", "Responsible borrower: " + borrowerName(current.loan.borrowerId));
        add(card, "p", item.onsite ? "Location: makerspace" : "Location: with borrower");
        if (current.label === "Overdue") {
          const hours = Math.floor((now - current.loan.dueAt) / 3600000);
          add(card, "p", hours ? hours + " hours past due" : "Less than one hour past due");
        }
      }
    }
    if (current.reservation && view === "desk") {
      add(card, "p", "Reserved for " + borrowerName(current.reservation.borrowerId) + " · At loan desk");
    }
    const actions = add(card, "div", "", "actions");
    const button = (label, action, message, person = borrowerId) => {
      add(actions, "button", label).onclick = () => perform(action, item.id, person, message);
    };
    if (view === "catalog" && current.label === "Available") {
      button("Reserve", "reserve", item.name + " reserved.");
    }
    if (view === "catalog" && current.reservation?.borrowerId === borrowerId) {
      button("Cancel my reservation", "cancel", "Reservation canceled.");
    }
    if (view === "desk" && (current.label === "Available" || current.reservation)) {
      button("Check out", "checkout", item.name + " checked out.", current.reservation?.borrowerId ?? borrowerId);
    }
    if (view !== "catalog" && current.loan) {
      const form = add(actions, "form", "");
      const label = add(form, "label", "Return condition");
      const condition = add(label, "select", "");
      add(condition, "option", "Choose condition").value = "";
      condition.required = true;
      for (const option of ["Good", "Worn", "Damaged"]) add(condition, "option", option);
      add(form, "button", "Check in").type = "submit";
      form.onsubmit = event => {
        event.preventDefault();
        perform("checkin", item.id, current.loan.borrowerId, item.name + " checked in.", condition.value);
      };
    }
  }
  if (!cards.children.length) add(cards, "p", "No equipment matches this view.");
}

for (const id of ["catalog", "desk", "overdue"]) {
  $(id).onclick = () => {
    $(view).setAttribute("aria-pressed", "false");
    view = id;
    $(id).setAttribute("aria-pressed", "true");
    $("heading").textContent = $(id).textContent;
    $("filter").disabled = id === "overdue";
    $("notice").textContent = "";
    render();
  };
}
$("search").oninput = render;
$("filter").onchange = render;
$("borrower").onchange = () => {
  $("notice").textContent = "";
  render();
};
render();
