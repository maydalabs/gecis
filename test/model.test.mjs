import test from "node:test";
import assert from "node:assert/strict";
import { begin, update, next } from "../lib/model.ts";
const run = (path, ...events) => events.reduce(update, begin(path));
test("Lost receipt keeps the gate closed and rechecks the same entry", () => {
  const t = run("lost", "scan");
  assert.equal(t.view, "uncertain");
  assert.equal(t.writes, 1);
  assert.equal(update(t, "pass"), t);
  assert.equal(update(t, "scan"), t);
  const result = update(t, "lookup");
  assert.equal(result.view, "granted");
  assert.equal(result.reads, 1);
  assert.equal(result.writes, 1);
});
test("A previous entry through B is never admitted again at A", () => {
  const t = run("other", "scan", "pass", "lookup", "scan");
  assert.equal(t.view, "other");
  assert.equal(t.writes, 0);
  assert.equal(t.entries, 0);
});
test("No update on repeated passage, scan or response", () => {
  const t = run("normal", "scan", "scan", "pass", "pass", "lookup");
  assert.equal(t.entries, 1);
  assert.equal(t.writes, 1);
  assert.equal(t.view, "used");
});
test("Restoring connectivity alone cannot allow a guest through", () => {
  const t = run("offline", "scan", "lookup", "pass");
  assert.equal(t.view, "offline");
  assert.equal(run("offline", "scan", "connect", "pass").view, "uncertain");
  assert.equal(run("offline", "scan", "connect", "lookup", "pass").entries, 1);
});
test("A second missing response requires manual review, even with a ledger entry", () => {
  for (const start of [
    run("lost", "scan"),
    run("offline", "scan", "connect"),
  ]) {
    const review = update(start, "unresolved");
    assert.equal(review.view, "manual");
    assert.equal(review.writes, 1);
    assert.equal(review.entries, 0);
    assert.equal(next(review), null);
    for (const action of [
      "scan",
      "lookup",
      "connect",
      "pass",
      "unresolved",
      "rescan",
    ])
      assert.equal(update(review, action), review);
  }
});
test("All four journeys enforce the visible approval rule for every event up to depth seven", () => {
  let count = 0;
  function visit(t, depth) {
    count++;
    assert.ok(t.entries <= 1 && t.writes <= 1);
    if (depth > 0)
      for (const ev of [
        "scan",
        "lookup",
        "connect",
        "pass",
        "unresolved",
        "rescan",
      ]) {
        const n = update(t, ev);
        if (next(t) !== ev && !(ev === "unresolved" && t.view === "uncertain"))
          assert.equal(n, t);
        if (n.entries > t.entries)
          assert.ok(t.view === "granted" && t.owner === "A" && ev === "pass");
        if (n.view === "granted") assert.equal(n.owner, "A");
        if (n.writes > t.writes) assert.equal(ev, "scan");
        visit(n, depth - 1);
      }
  }
  for (const path of ["lost", "other", "normal", "offline"])
    visit(begin(path), 7);
  assert.equal(count, 1343692);
});
import { start, advance, counts, event } from "../lib/model.ts";
test("A real second scan is handled by B without incrementing the total", () => {
  const t = run("lost", "scan", "lookup", "pass", "rescan");
  assert.equal(t.view, "denied");
  assert.deepEqual(counts(t), { records: 1, atA: 1, atB: 0, admitted: 1 });
  assert.equal(update(t, "rescan"), t);
});
test("Operators cannot count the pre-existing B entry at A", () => {
  const t = run("other", "scan", "lookup", "pass", "rescan");
  assert.deepEqual(counts(t), { records: 1, atA: 0, atB: 1, admitted: 1 });
});
test("An unacknowledged scan never records physical entry", () => {
  for (const t of [
    run("lost", "scan"),
    run("offline", "scan", "connect", "unresolved"),
    run("normal", "scan"),
  ]) {
    assert.deepEqual(counts(t), { records: 1, atA: 0, atB: 0, admitted: 0 });
  }
});
test("History follows accepted actions, including a failed second gate, without leaking state between runs", () => {
  let trace = start("offline");
  const initial = trace;
  for (const a of [
    "scan",
    "scan",
    "pass",
    "connect",
    "lookup",
    "pass",
    "pass",
    "rescan",
    "rescan",
  ])
    trace = advance(trace, a);
  assert.deepEqual(
    trace.map((t) => t.view),
    ["ready", "offline", "uncertain", "granted", "used", "denied"],
  );
  assert.ok(trace.every((t) => event(t).length > 0));
  assert.equal(initial.length, 1);
  assert.deepEqual(start("offline"), initial);
  assert.equal(advance(trace, "scan"), trace);
});
