import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  EikogramError,
  LossEntry,
  LossError,
  LossReport,
} from "../src/index.js";

describe("LossEntry", () => {
  it("carries a code and a detail", () => {
    const entry = new LossEntry("unsupported-element", "filter dropped");
    assert.equal(entry.code, "unsupported-element");
    assert.equal(entry.detail, "filter dropped");
    assert.equal(entry.toString(), "unsupported-element: filter dropped");
    assert.ok(entry.equals(new LossEntry("unsupported-element", "filter dropped")));
    assert.ok(!entry.equals(new LossEntry("clip", "filter dropped")));
    assert.ok(entry.clone().equals(entry));
  });
});

describe("LossReport", () => {
  it("is faithful when empty", () => {
    const report = LossReport.faithful();
    assert.equal(report.isFaithful, true);
    assert.deepEqual(report.entries, []);
    assert.equal(report.length, 0);
    assert.equal(report.toString(), "faithful projection");
    assert.ok(report.equals(new LossReport()));
    assert.doesNotThrow(() => report.raiseForLoss());
  });

  it("records losses with push and merges other reports", () => {
    const report = LossReport.loss("unsupported-element", "filter dropped");
    assert.equal(report.isFaithful, false);
    assert.equal(report.length, 1);
    assert.equal(report.entries[0]?.code, "unsupported-element");
    assert.equal(report.entries[0]?.detail, "filter dropped");

    report.push("clip", "clip approximated");
    const other = LossReport.faithful();
    other.push("font", "font substituted");
    report.merge(other);

    assert.equal(report.length, 3);
    assert.deepEqual(
      report.entries.map((entry) => entry.code),
      ["unsupported-element", "clip", "font"],
    );
    assert.equal(
      report.toString(),
      "unsupported-element: filter dropped; clip: clip approximated; font: font substituted",
    );
    // merge appends copies: the other report is unchanged and still usable.
    assert.equal(other.length, 1);
    assert.equal(other.entries[0]?.code, "font");

    // entries is a fresh array copy.
    const entries = report.entries;
    entries.pop();
    assert.equal(report.length, 3);

    // iteration walks the entries in order.
    assert.deepEqual(
      [...report].map((entry) => entry.code),
      ["unsupported-element", "clip", "font"],
    );
  });

  it("builds from a list of entries", () => {
    const report = new LossReport([
      new LossEntry("a", "first"),
      new LossEntry("b", "second"),
    ]);
    assert.equal(report.length, 2);
    assert.equal(report.entries[1]?.detail, "second");
    assert.ok(LossReport.loss("a", "first").equals(new LossReport([new LossEntry("a", "first")])));
    assert.ok(!report.equals(LossReport.faithful()));
  });

  it("raises a LossError carrying the report when not faithful", () => {
    const report = LossReport.loss("clip", "clip approximated");
    assert.throws(
      () => report.raiseForLoss(),
      (error: unknown) => {
        assert.ok(error instanceof LossError);
        assert.ok(error instanceof EikogramError);
        assert.ok(error instanceof Error);
        assert.equal(error.name, "LossError");
        assert.equal(error.message, "clip: clip approximated");
        assert.equal(error.loss, report);
        assert.ok(error.loss.equals(report));
        return true;
      },
    );
  });

  it("clones independently", () => {
    const report = LossReport.loss("a", "first");
    const copy = report.clone();
    assert.ok(report.equals(copy));
    copy.push("b", "second");
    assert.equal(report.length, 1);
    assert.equal(copy.length, 2);
    assert.ok(!report.equals(copy));
  });
});
