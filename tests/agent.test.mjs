import test from "node:test";
import assert from "node:assert/strict";
import {
  fresh,
  advance,
  extractLocation,
  classify,
  formatTicket,
  edit,
} from "../dist/agent.mjs";
const flow = (...turns) =>
  turns.reduce((r, t) => advance(r.state, t), { state: fresh() });
test("complete report extracts room and requires explicit confirmation", () => {
  const r = flow("Fan not working in room 302", "After 4 PM");
  assert.equal(r.state.step, "confirm");
  assert.equal(r.state.draft.location, "Room 302");
  assert.equal(r.completed, undefined);
  const done = advance(r.state, "confirm");
  assert.equal(done.completed.category, "Electrical");
  assert.equal(done.completed.access, "After 4 PM");
  assert.equal(done.state.step, "done");
  assert.equal(advance(done.state, "confirm").completed, undefined);
});
test("asks missing location", () => {
  const r = flow("The tap is leaking", "Common washroom", "Anytime", "yes");
  assert.equal(r.completed.location, "Common washroom");
  assert.equal(r.completed.category, "Plumbing");
});
test("clarifies short utterance", () => {
  const r = flow("fan");
  assert.equal(r.state.step, "detail");
  assert.equal(advance(r.state, "It suddenly stopped").state.step, "location");
});
test("review corrections preserve other fields", () => {
  let r = flow(
    "Wifi keeps disconnecting",
    "Room 6",
    "Evening",
    "change location",
    "Room 9",
    "confirm",
  );
  assert.equal(r.completed.location, "Room 9");
  assert.equal(r.completed.access, "Evening");
  assert.equal(r.completed.category, "Network");
});
test("cannot accidentally submit from review", () => {
  let r = flow("Fan broken in room 8", "Anytime", "maybe later");
  assert.equal(r.state.step, "confirm");
  assert.equal(r.completed, undefined);
});
test("cancel clears draft", () => {
  let r = flow("Fan broken in room 8", "cancel");
  assert.deepEqual(r.state, fresh());
});
test("Gujarati and Hindi room numerals", () => {
  assert.equal(extractLocation("રૂમ ૩૦૨ માં પંખો બંધ છે"), "Room 302");
  assert.equal(extractLocation("कमरा २०३"), "Room 203");
});
test("Gujarati report can finish", () => {
  let s = fresh();
  for (const t of ["રૂમ ૩૦૨ માં પંખો બંધ છે", "સાંજે", "હા"])
    s = advance(s, t, "gu-IN").state;
  assert.equal(s.step, "done");
});
test("classify urgent and high", () => {
  assert.equal(classify("sparks from socket").priority, "Urgent");
  assert.equal(classify("no water in bathroom").priority, "High");
});
test("empty input retains state", () => {
  const s = fresh();
  assert.deepEqual(advance(s, "  ").state, s);
});
test("button edit routes correctly", () => {
  const r = flow("Tap leaks in room 1", "Anytime");
  const e = edit(r.state, "issue");
  const next = advance(e.state, "Tap bursts and floods floor");
  assert.equal(next.state.step, "confirm");
  assert.equal(classify(next.state.draft.issue).priority, "Urgent");
});
test("formatted output preserves all details", () => {
  const t = {
    ...flow("Fan broken in room 8", "Anytime", "confirm").completed,
    id: "FM-TEST",
    createdAt: "2026-12-19T00:00:00Z",
  };
  assert.match(formatTicket(t), /Room 8/);
  assert.match(formatTicket(t), /Anytime/);
  assert.match(formatTicket(t), /Prepared/);
});
