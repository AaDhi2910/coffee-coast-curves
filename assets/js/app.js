"use strict";

const storageKey = (area) =>
  currentTrip.id === "coffee-coast-curves-2026" ? `ccc_${area}` : `ccc_${currentTrip.id}_${area}`;

const STORAGE = {
  bookings: storageKey("bookings"),
  calculator: storageKey("calc"),
  checks: storageKey("checks")
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function make(tag, options = {}) {
  const node = document.createElement(tag);
  if (options.className) node.className = options.className;
  if (options.text !== undefined) node.textContent = options.text;
  if (options.id) node.id = options.id;
  if (options.attrs) {
    Object.entries(options.attrs).forEach(([name, value]) => node.setAttribute(name, value));
  }
  return node;
}

function readStorage(key, fallback = {}) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The page remains usable when storage is disabled.
  }
}

function setActive(items, index) {
  items.forEach((item, itemIndex) => {
    const active = itemIndex === index;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
}

function renderMap(index) {
  const embed = currentTrip.maps[index];
  if (!embed) return;

  const routes = embed.routes || [{ label: embed.label, src: embed.src }];
  const maps = routes.map((route) => {
    const figure = make("figure", { className: "route-map" });
    const frame = make("iframe", {
      attrs: {
        src: route.src,
        title: `${route.label} route map`,
        loading: "lazy",
        allowfullscreen: "",
        referrerpolicy: "no-referrer-when-downgrade"
      }
    });
    figure.append(make("figcaption", { text: route.label }), frame);
    return figure;
  });
  const map = $("#map");
  map.classList.toggle("is-full-trip", routes.length > 1);
  map.replaceChildren(...maps);
  setActive($$(".map-tab"), index);
}

function renderMapTabs() {
  const tabs = $("#mapTabs");
  currentTrip.maps.forEach((embed, index) => {
    const button = make("button", {
      className: `map-tab${index === 0 ? " active" : ""}`,
      text: embed.label,
      attrs: {
        type: "button",
        role: "tab",
        "aria-selected": String(index === 0)
      }
    });
    button.addEventListener("click", () => renderMap(index));
    tabs.append(button);
  });
  renderMap(0);
}

function selectDay(index, scroll = false) {
  setActive($$(".day-pill"), index);
  syncJournalIndex(index);
  renderMap(index + 1);
  $("#currentDayNumber").textContent = String(index + 1).padStart(2, "0");

  if (scroll) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = $("#journey");
    if (window.__cccLenis && !reduceMotion) {
      window.__cccLenis.scrollTo(target, { offset: -12 });
    } else {
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    }
  }
}

function activeDayIndex() {
  const index = $$(".day-pill").findIndex((button) => button.classList.contains("active"));
  return index < 0 ? 0 : index;
}

function moveDay(direction) {
  const nextIndex = Math.min(
    currentTrip.days.length - 1,
    Math.max(0, activeDayIndex() + direction)
  );
  openDay(nextIndex);
  selectDay(nextIndex);
}

function bindJourneyCarousel() {
  $("#previousDay").addEventListener("click", () => moveDay(-1));
  $("#nextDay").addEventListener("click", () => moveDay(1));
}

function renderDayNav() {
  const nav = $("#dayNav");
  currentTrip.days.forEach((day, index) => {
    const button = make("button", {
      className: `day-pill${index === 0 ? " active" : ""}`,
      attrs: {
        type: "button",
        "aria-selected": String(index === 0),
        "aria-controls": `day-panel-${index}`
      }
    });
    button.append(
      make("span", { text: `Day ${day.day}` }),
      make("span", { className: "km", text: `${day.km} km` })
    );
    button.addEventListener("click", () => {
      openDay(index);
      selectDay(index, true);
    });
    nav.append(button);
  });
}

function appendRoute(body, day) {
  const route = make("div", { className: "route-strip", attrs: { "aria-label": "Route stops" } });
  const titleStops = day.title.split("→").map((stop) => stop.trim());
  const stops = [titleStops[0] || day.title, ...day.via, titleStops[1]].filter(Boolean);
  stops.forEach((stop, index) => {
    route.append(make("span", { className: "route-dot", text: stop }));
    if (index < stops.length - 1) {
      route.append(
        make("span", { className: "route-arrow", text: "→", attrs: { "aria-hidden": "true" } })
      );
    }
  });
  body.append(route);
}

function appendSchedule(body, day) {
  const wrap = make("section", { className: "schedule-block" });
  wrap.append(make("h4", { className: "journal-block-title", text: "Timeline" }));
  const list = make("ul", { className: "schedule-list" });
  day.schedule.forEach((entry) => {
    const item = make("li", { className: "schedule-item" });
    const description = make("span", { className: "schedule-what", text: entry.w });
    description.append(
      make("span", { className: `schedule-tag tag-${entry.tag}`, text: entry.tag })
    );
    item.append(make("time", { className: "schedule-time", text: entry.t }), description);
    list.append(item);
  });
  wrap.append(list);
  body.append(wrap);
}

function appendFood(body, day) {
  const section = make("section", { className: "food-section" });
  section.append(make("h4", { className: "journal-block-title", text: "Food notes" }));
  const list = make("ul", { className: "food-list" });
  day.food.forEach((food) => list.append(make("li", { className: "food-item", text: food })));
  section.append(list);
  body.append(section);
}

function appendBooking(body, booking) {
  const label = make("div", { className: "booking-label", text: booking.label });
  const grid = make("div", { className: "booking-grid" });
  const name = make("input", {
    id: `${booking.id}-n`,
    attrs: {
      type: "text",
      placeholder: "Hotel / property name",
      "aria-label": `${booking.label} property name`
    }
  });
  const reference = make("input", {
    id: `${booking.id}-r`,
    attrs: {
      type: "text",
      placeholder: "Booking reference or link",
      "aria-label": `${booking.label} reference`
    }
  });
  const checkLabel = make("label");
  const check = make("input", { id: `${booking.id}-ok`, attrs: { type: "checkbox" } });
  checkLabel.append(check, document.createTextNode("Booked"));
  grid.append(name, reference, checkLabel);
  body.append(label, grid);
}

function appendStay(body, day) {
  const section = make("section", { className: "stay-row" });
  section.append(
    make("h4", {
      className: "journal-block-title",
      text: day.bookings.length ? `Stay · ${day.stay}` : day.stay
    })
  );
  day.bookings.forEach((booking) => appendBooking(section, booking));
  body.append(section);
}

function appendMapLink(body, day) {
  body.append(
    make("a", {
      className: "gmaps-link",
      text: "Open this route in Google Maps ↗",
      attrs: { href: day.gmaps, target: "_blank", rel: "noopener noreferrer" }
    })
  );
}

function createDayCard(day, index) {
  const article = make("article", {
    id: `dc-${index}`,
    className: `day-card${index === 0 ? " open" : ""}`,
    attrs: { "aria-labelledby": `day-title-${index}` }
  });
  if (index !== 0) article.setAttribute("hidden", "");

  const header = make("header", { className: "day-header" });
  const heading = make("div", { className: "day-header-text" });
  heading.append(
    make("h3", { id: `day-title-${index}`, text: day.title }),
    make("span", { className: "meta", text: `${day.date} · ${day.km} km · ${day.hrs}` })
  );
  header.append(
    make("span", { className: "day-num", text: String(day.day).padStart(2, "0") }),
    heading,
    make("span", { className: "day-badge", text: day.tag })
  );

  const body = make("div", {
    id: `day-panel-${index}`,
    className: "day-body"
  });
  const page = make("div", { className: "day-page" });
  const facts = make("div", { className: "day-facts" });
  [
    ["Distance", `${day.km} km`],
    ["Saddle time", day.hrs],
    ["Date", day.date]
  ].forEach(([label, value]) => {
    const fact = make("div", { className: "day-fact" });
    fact.append(make("span", { text: label }), make("strong", { text: value }));
    facts.append(fact);
  });
  page.append(facts);
  appendRoute(page, day);
  appendSchedule(page, day);
  const notes = make("div", { className: "day-notes" });
  appendFood(notes, day);
  appendStay(notes, day);
  page.append(notes);
  appendMapLink(page, day);
  body.append(page);
  article.append(header, body);
  return article;
}

function renderJournalIndex() {
  const index = $("#journalIndex");
  if (!index) return;
  currentTrip.days.forEach((day, dayIndex) => {
    const item = make("li");
    const button = make("button", {
      className: `journal-index-btn${dayIndex === 0 ? " is-active" : ""}`,
      attrs: { type: "button" }
    });
    if (dayIndex === 0) button.setAttribute("aria-current", "page");
    button.append(
      make("span", { className: "journal-index-num", text: String(day.day).padStart(2, "0") }),
      make("span", {
        className: "journal-index-copy",
        text: day.title.split("→")[0].trim()
      }),
      make("span", { className: "journal-index-km", text: `${day.km} km` })
    );
    button.addEventListener("click", () => {
      openDay(dayIndex);
      selectDay(dayIndex, true);
    });
    item.append(button);
    index.append(item);
  });
}

function syncJournalIndex(activeIndex) {
  $$(".journal-index-btn").forEach((button, index) => {
    const active = index === activeIndex;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

function renderDays() {
  const fragment = document.createDocumentFragment();
  currentTrip.days.forEach((day, index) => fragment.append(createDayCard(day, index)));
  $("#dayCards").append(fragment);
  renderJournalIndex();
}

function openDay(index) {
  $$(".day-card").forEach((dayCard, dayIndex) => {
    const active = dayIndex === index;
    dayCard.classList.toggle("open", active);
    if (active) dayCard.removeAttribute("hidden");
    else dayCard.setAttribute("hidden", "");
  });
}

function allBookings() {
  return currentTrip.days.flatMap((day) => day.bookings);
}

function findBookingDay(bookingId) {
  return currentTrip.days.findIndex((day) =>
    day.bookings.some((booking) => booking.id === bookingId)
  );
}

function goToBooking(bookingId) {
  const dayIndex = findBookingDay(bookingId);
  if (dayIndex < 0) return;

  openDay(dayIndex);
  selectDay(dayIndex);
  const field = document.getElementById(`${bookingId}-n`);
  field.scrollIntoView({ behavior: "smooth", block: "center" });
  window.setTimeout(() => field.focus({ preventScroll: true }), 400);
}

function bookingFields(booking) {
  return {
    name: document.getElementById(`${booking.id}-n`),
    reference: document.getElementById(`${booking.id}-r`),
    checked: document.getElementById(`${booking.id}-ok`)
  };
}

function saveBookings() {
  const state = {};
  allBookings().forEach((booking) => {
    const fields = bookingFields(booking);
    state[booking.id] = {
      name: fields.name.value,
      ref: fields.reference.value,
      ok: fields.checked.checked
    };
  });
  writeStorage(STORAGE.bookings, state);
  updateBookingTracker();
}

function loadBookings() {
  const state = readStorage(STORAGE.bookings);
  allBookings().forEach((booking) => {
    const saved = state[booking.id] || {};
    const fields = bookingFields(booking);
    fields.name.value = saved.name || "";
    fields.reference.value = saved.ref || "";
    fields.checked.checked = Boolean(saved.ok);
  });
  updateBookingTracker();
}

function updateBookingTracker() {
  const bookings = allBookings();
  const completed = bookings.filter((booking) => bookingFields(booking).checked.checked).length;
  const percent = bookings.length ? Math.round((completed / bookings.length) * 100) : 0;
  $("#trackerLabel").textContent = `${completed} / ${bookings.length} booked`;
  $("#trackerPercent").textContent = `${percent}%`;
  $("#trackerFill").style.width = `${percent}%`;
  $(".tracker-bar").setAttribute("aria-valuenow", String(percent));

  const summary = $("#bookingSummary");
  summary.replaceChildren();
  bookings.forEach((booking, index) => {
    const fields = bookingFields(booking);
    const done = fields.checked.checked;
    const kind = /raft|party|dinner|ticket|activity/i.test(booking.label) ? "Ticket" : "Stay";
    const item = make("button", {
      className: `booking-summary-item${done ? " is-done" : ""}`,
      attrs: {
        type: "button",
        "aria-label": `Edit ${booking.label}`
      }
    });
    const main = make("span", { className: "booking-ticket-main" });
    main.append(
      make("span", { className: "booking-ticket-kind", text: kind }),
      make("span", {
        className: "booking-ticket-title",
        text: booking.label
      }),
      make("span", {
        className: "booking-ticket-meta",
        text: fields.name.value || (done ? "Confirmed" : "Awaiting details")
      })
    );
    item.append(
      make("span", {
        className: "booking-ticket-index",
        text: String(index + 1).padStart(2, "0")
      }),
      main,
      make("span", {
        className: "booking-ticket-stamp",
        text: done ? "Booked" : "Open"
      })
    );
    item.addEventListener("click", () => goToBooking(booking.id));
    summary.append(item);
  });
}

function bindBookings() {
  $("#dayCards").addEventListener("input", (event) => {
    if (event.target.closest(".booking-grid")) saveBookings();
  });
  $("#dayCards").addEventListener("change", (event) => {
    if (event.target.closest(".booking-grid")) saveBookings();
  });
  loadBookings();
}

const CALCULATOR_IDS = ["calcMil", "calcPet", "calcRiders", "calcBikes", "calcStay", "calcFood"];

function calculatorValues() {
  const [mil, pet, riders, bikes, stay, food] = CALCULATOR_IDS.map((id) => {
    const input = document.getElementById(id);
    const minimum = Number(input.min) || 0;
    return Math.max(minimum, Number(input.value) || Number(input.defaultValue) || minimum);
  });
  return { mil, pet, riders, bikes, stay, food };
}

function resultColumn(value, label) {
  const column = make("div");
  column.append(
    make("div", {
      className: "result-value",
      text: `₹${Math.round(value).toLocaleString("en-IN")}`
    }),
    make("div", { className: "result-label", text: label })
  );
  return column;
}

function calculateBudget() {
  const values = calculatorValues();
  const litres = Math.ceil((currentTrip.metrics.distanceKm / values.mil) * values.bikes);
  const fuel = litres * values.pet;
  const stay = values.stay * currentTrip.metrics.nights;
  const food = values.food * currentTrip.metrics.days * values.riders;
  const total = fuel + stay + food;
  const perPerson = Math.ceil(total / values.riders);
  const grid = make("div", { className: "result-grid" });
  grid.append(
    resultColumn(fuel, `Fuel · ${litres} L`),
    resultColumn(stay, `Stay · ${currentTrip.metrics.nights} nights`),
    resultColumn(food, `Food · ${values.riders} × ${currentTrip.metrics.days} days`)
  );
  $("#calcResult").replaceChildren(
    grid,
    make("div", { className: "big", text: `₹${Math.round(total).toLocaleString("en-IN")} total` }),
    make("div", {
      className: "per",
      text: `About ₹${perPerson.toLocaleString("en-IN")} per person`
    })
  );
  writeStorage(STORAGE.calculator, values);
}

function bindCalculator() {
  const saved = readStorage(STORAGE.calculator);
  const keys = ["mil", "pet", "riders", "bikes", "stay", "food"];
  const defaults = {
    mil: currentTrip.budget.defaultMileage,
    pet: currentTrip.budget.petrolPrice,
    riders: currentTrip.metrics.riders,
    bikes: currentTrip.metrics.bikes,
    stay: currentTrip.budget.stayPerNight,
    food: currentTrip.budget.foodPerDayPerPerson
  };

  const preset = $("#bikePreset");
  currentTrip.bikes.forEach((bike) => {
    preset.append(
      make("option", {
        text: `${bike.name} · ${bike.mileage} km/l`,
        attrs: { value: String(bike.mileage) }
      })
    );
  });

  CALCULATOR_IDS.forEach((id, index) => {
    const key = keys[index];
    document.getElementById(id).value = saved[key] ?? defaults[key];
    document.getElementById(id).addEventListener("input", calculateBudget);
  });
  preset.addEventListener("change", (event) => {
    if (event.target.value) $("#calcMil").value = event.target.value;
    calculateBudget();
  });
  calculateBudget();
}

let checklistState = {};

function updateChecklistProgress() {
  const count = currentTrip.checklist.filter((_, index) => checklistState[index]).length;
  $("#checklistProgress").textContent = `${count} of ${currentTrip.checklist.length} packed`;
}

function saveChecklist() {
  writeStorage(STORAGE.checks, checklistState);
  updateChecklistProgress();
}

function renderChecklist() {
  checklistState = readStorage(STORAGE.checks);
  const list = $("#checklist");
  currentTrip.checklist.forEach((item, index) => {
    const row = make("li", { className: checklistState[index] ? "done" : "" });
    const label = make("label");
    const input = make("input", {
      attrs: { type: "checkbox", "data-check-index": String(index) }
    });
    input.checked = Boolean(checklistState[index]);
    label.append(input, make("span", { className: "cl-text", text: item }));
    row.append(label);
    list.append(row);
  });
  list.addEventListener("change", (event) => {
    const input = event.target.closest("[data-check-index]");
    if (!input) return;
    checklistState[input.dataset.checkIndex] = input.checked;
    input.closest("li").classList.toggle("done", input.checked);
    saveChecklist();
  });
  $("#clearChecklist").addEventListener("click", () => {
    checklistState = {};
    $$("[data-check-index]", list).forEach((input) => {
      input.checked = false;
      input.closest("li").classList.remove("done");
    });
    saveChecklist();
  });
  updateChecklistProgress();
}

async function copyTripBrief() {
  const status = $("#copyStatus");
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(currentTrip.shareText);
    } else {
      const field = make("textarea");
      field.value = currentTrip.shareText;
      field.setAttribute("readonly", "");
      field.className = "clipboard-fallback";
      document.body.append(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy command was unavailable");
    }
    status.textContent = "Trip brief copied to your clipboard.";
  } catch {
    status.textContent =
      "Could not copy automatically. Open the preview and copy the text manually.";
  }
}

function collectPlanExport() {
  const bookings = {};
  allBookings().forEach((booking) => {
    const fields = bookingFields(booking);
    bookings[booking.id] = {
      name: fields.name.value,
      ref: fields.reference.value,
      ok: fields.checked.checked
    };
  });
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    tripId: currentTrip.id,
    tripTitle: currentTrip.title || currentTrip.name || "Coffee, Coast & Curves",
    bookings,
    calculator: calculatorValues(),
    checklist: readStorage(STORAGE.checks)
  };
}

function setPlanStatus(message) {
  const status = $("#planTransferStatus");
  if (status) status.textContent = message;
}

function exportPlan() {
  const payload = collectPlanExport();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const stamp = payload.exportedAt.slice(0, 10);
  const link = make("a", {
    attrs: {
      href: URL.createObjectURL(blob),
      download: `road-journal-plan-${stamp}.json`
    }
  });
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
  setPlanStatus("Plan downloaded. Share the file with the crew or keep it as a backup.");
}

function applyImportedPlan(data) {
  if (!data || typeof data !== "object") throw new Error("Invalid plan file");
  if (data.tripId && data.tripId !== currentTrip.id) {
    throw new Error("This file belongs to a different trip");
  }

  if (data.bookings && typeof data.bookings === "object") {
    writeStorage(STORAGE.bookings, data.bookings);
    loadBookings();
  }

  if (data.calculator && typeof data.calculator === "object") {
    writeStorage(STORAGE.calculator, data.calculator);
    const keys = ["mil", "pet", "riders", "bikes", "stay", "food"];
    CALCULATOR_IDS.forEach((id, index) => {
      const key = keys[index];
      if (data.calculator[key] != null) {
        document.getElementById(id).value = data.calculator[key];
      }
    });
    calculateBudget();
  }

  if (data.checklist && typeof data.checklist === "object") {
    writeStorage(STORAGE.checks, data.checklist);
    checklistState = data.checklist;
    $$("[data-check-index]").forEach((input) => {
      const checked = Boolean(checklistState[input.dataset.checkIndex]);
      input.checked = checked;
      input.closest("li")?.classList.toggle("done", checked);
    });
    updateChecklistProgress();
  }

  setPlanStatus("Plan imported into this device.");
}

async function importPlanFile(file) {
  const text = await file.text();
  const data = JSON.parse(text);
  applyImportedPlan(data);
}

function bindPlanTransfer() {
  const exportBtn = $("#exportPlan");
  const importInput = $("#importPlan");
  if (!exportBtn || !importInput) return;

  exportBtn.addEventListener("click", exportPlan);
  importInput.addEventListener("change", async () => {
    const file = importInput.files?.[0];
    if (!file) return;
    try {
      await importPlanFile(file);
    } catch {
      setPlanStatus("Could not import that file. Use a Road Journals plan JSON export.");
    } finally {
      importInput.value = "";
    }
  });
}

function bindDeskTabs() {
  const desk = $(".desk-surface");
  if (!desk) return;

  const tabs = $$(".desk-tab", desk);
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const panel = tab.dataset.deskTab;
      if (!panel) return;
      desk.dataset.deskPanel = panel;
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
    });
  });
}

function initialise() {
  $("#currentDayNumber").textContent = "01";
  const dayTotal = $(".day-total");
  if (dayTotal) {
    dayTotal.textContent = `/ ${String(currentTrip.days.length).padStart(2, "0")}`;
  }
  renderMapTabs();
  renderDayNav();
  renderDays();
  bindJourneyCarousel();
  bindBookings();
  bindCalculator();
  renderChecklist();
  bindDeskTabs();
  bindPlanTransfer();
  $("#waBox").textContent = currentTrip.shareText;
  $(".copy-btn").addEventListener("click", copyTripBrief);
}

initialise();
