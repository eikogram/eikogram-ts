import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { EikogramError, Matrix, PathGeometry, Segment } from "../src/index.js";

describe("Matrix", () => {
  it("carries the six affine components and an identity", () => {
    const matrix = new Matrix(2, 0, 0, 3, 10, 20);
    assert.equal(matrix.m11, 2);
    assert.equal(matrix.m12, 0);
    assert.equal(matrix.m21, 0);
    assert.equal(matrix.m22, 3);
    assert.equal(matrix.dx, 10);
    assert.equal(matrix.dy, 20);

    const identity = Matrix.identity();
    assert.equal(identity.m11, 1);
    assert.equal(identity.m22, 1);
    assert.equal(identity.dx, 0);
    assert.ok(identity.equals(new Matrix(1, 0, 0, 1, 0, 0)));
    assert.ok(identity.toString().startsWith("Matrix("));
  });

  it("compares and clones by value", () => {
    const matrix = new Matrix(1, 2, 3, 4, 5, 6);
    const copy = matrix.clone();
    assert.ok(matrix.equals(copy));
    assert.ok(!matrix.equals(new Matrix(1, 2, 3, 4, 5, 7)));
    assert.ok(!matrix.equals(new Matrix(1, 2, 3, 4, 5, 6).toString()));
    assert.ok(!matrix.equals(null));
    assert.notEqual(copy, matrix);
  });
});

describe("Segment", () => {
  it("builds the move, line, cubic, arc and close forms", () => {
    const move = Segment.moveTo(1.5, 2.5);
    assert.equal(move.kind, "move_to");
    assert.equal(move.x, 1.5);
    assert.equal(move.y, 2.5);

    const line = Segment.lineTo(3, 4);
    assert.equal(line.kind, "line_to");
    assert.equal(line.x, 3);
    assert.equal(line.y, 4);

    const cubic = Segment.cubicTo(1, 2, 3, 4, 5, 6);
    assert.equal(cubic.kind, "cubic_to");
    assert.equal(cubic.x1, 1);
    assert.equal(cubic.y1, 2);
    assert.equal(cubic.x2, 3);
    assert.equal(cubic.y2, 4);
    assert.equal(cubic.x, 5);
    assert.equal(cubic.y, 6);

    const arc = Segment.arcTo(10, 20, 45, true, false, 5, 6);
    assert.equal(arc.kind, "arc_to");
    assert.equal(arc.rx, 10);
    assert.equal(arc.ry, 20);
    assert.equal(arc.rotation, 45);
    assert.equal(arc.large, true);
    assert.equal(arc.sweep, false);
    assert.equal(arc.x, 5);
    assert.equal(arc.y, 6);

    const close = Segment.close();
    assert.equal(close.kind, "close");
  });

  it("throws an EikogramError for a field the kind does not carry", () => {
    const close = Segment.close();
    assert.throws(() => close.x, (error: unknown) => {
      assert.ok(error instanceof EikogramError);
      assert.match(error.message, /close has no attribute 'x'/);
      return true;
    });
    assert.throws(() => Segment.moveTo(0, 0).x1, /move_to has no attribute 'x1'/);
    assert.throws(() => Segment.arcTo(1, 1, 0, false, false, 0, 0).x1, /arc_to has no attribute 'x1'/);
    assert.throws(() => Segment.cubicTo(0, 0, 0, 0, 0, 0).rx, /cubic_to has no attribute 'rx'/);
  });

  it("compares and clones by value", () => {
    const cubic = Segment.cubicTo(1, 2, 3, 4, 5, 6);
    assert.ok(cubic.equals(Segment.cubicTo(1, 2, 3, 4, 5, 6)));
    assert.ok(!cubic.equals(Segment.cubicTo(1, 2, 3, 4, 5, 7)));
    assert.ok(!cubic.equals(Segment.lineTo(5, 6)));
    assert.ok(!cubic.equals(null));
    const copy = cubic.clone();
    assert.ok(cubic.equals(copy));
    assert.ok(cubic.toString().includes("cubic_to"));
    assert.ok(Segment.arcTo(1, 2, 3, true, false, 4, 5).toString().includes("large=true"));
  });
});

describe("PathGeometry", () => {
  it("defaults to the tuple join with no segments", () => {
    const geometry = new PathGeometry();
    assert.equal(geometry.join, "tuple");
    assert.deepEqual(geometry.segments, []);
    assert.equal(geometry.toString(), "PathGeometry(segments=0, join='tuple')");
  });

  it("collects segments in order and mirrors the Rust push", () => {
    const move = Segment.moveTo(0, 0);
    const geometry = new PathGeometry("sequence", [move]);
    assert.equal(geometry.join, "sequence");
    assert.equal(geometry.segments.length, 1);
    assert.ok(geometry.segments[0].equals(move));

    geometry.push(Segment.lineTo(10, 0));
    geometry.push(Segment.close());
    assert.deepEqual(
      geometry.segments.map((segment) => segment.kind),
      ["move_to", "line_to", "close"],
    );

    // The pushed segment keeps working: push borrows, it does not consume.
    assert.equal(move.kind, "move_to");

    // segments is a fresh array copy; mutating it does not change the geometry.
    const segments = geometry.segments;
    segments.pop();
    assert.equal(geometry.segments.length, 3);
  });

  it("rejects an unknown join name", () => {
    assert.throws(
      () => new PathGeometry("spaces" as "tuple"),
      (error: unknown) => {
        assert.ok(error instanceof EikogramError);
        assert.match(error.message, /unknown coordinate join/);
        return true;
      },
    );
  });

  it("compares and clones by value, independently", () => {
    const geometry = new PathGeometry("tuple", [Segment.moveTo(0, 0)]);
    const same = new PathGeometry("tuple", [Segment.moveTo(0, 0)]);
    assert.ok(geometry.equals(same));
    assert.ok(!geometry.equals(new PathGeometry("sequence", [Segment.moveTo(0, 0)])));

    const copy = geometry.clone();
    assert.ok(geometry.equals(copy));
    copy.push(Segment.lineTo(1, 1));
    assert.equal(geometry.segments.length, 1);
    assert.equal(copy.segments.length, 2);
  });
});
