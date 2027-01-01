import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  Color,
  DevicePoint,
  DeviceRect,
  EikogramError,
  Raster,
  TextDraw,
  TextNative,
  TextRun,
} from "../src/index.js";

describe("TextNative", () => {
  it("carries the escapement and optional recovered height and baseline", () => {
    const native = new TextNative(900);
    assert.equal(native.escapement, 900);
    assert.equal(native.height, undefined);
    assert.equal(native.y, undefined);

    const full = new TextNative(1800, 12.5, 3.25);
    assert.equal(full.escapement, 1800);
    assert.equal(full.height, 12.5);
    assert.equal(full.y, 3.25);
    assert.ok(full.equals(new TextNative(1800, 12.5, 3.25)));
    assert.ok(!full.equals(native));
    assert.ok(full.clone().equals(full));
    assert.ok(full.toString().includes("TextNative("));
  });

  it("rejects a non-integer escapement", () => {
    assert.throws(() => new TextNative(90.5), (error: unknown) => {
      assert.ok(error instanceof EikogramError);
      assert.match(error.message, /escapement/);
      return true;
    });
  });
});

describe("TextRun", () => {
  it("carries the resolved device facts", () => {
    const bounds = new DeviceRect(0, 0, 100, 20);
    const reference = new DevicePoint(5, 15);
    const font = new Uint8Array([1, 2, 3, 4]);
    const run = new TextRun(bounds, reference, font, 3);
    assert.ok(run.bounds.equals(bounds));
    assert.ok(run.reference.equals(reference));
    assert.deepEqual(Array.from(run.font), [1, 2, 3, 4]);
    assert.equal(run.align, 3);

    const fromArray = new TextRun(bounds, reference, [1, 2, 3, 4], 3);
    assert.ok(run.equals(fromArray));
    assert.ok(run.clone().equals(run));
    assert.ok(run.toString().includes("TextRun("));

    assert.throws(() => new TextRun(bounds, reference, font, 1.5), /align/);
  });
});

describe("TextDraw", () => {
  it("defaults the optional font facts", () => {
    const text = new TextDraw(10, 50, 12, "Hello");
    assert.equal(text.x, 10);
    assert.equal(text.y, 50);
    assert.equal(text.fontHeight, 12);
    assert.equal(text.content, "Hello");
    assert.equal(text.face, undefined);
    assert.ok(text.color.equals(Color.black()));
    assert.equal(text.rotation, undefined);
    assert.equal(text.italic, false);
    assert.equal(text.underline, false);
    assert.equal(text.strikeout, false);
    assert.equal(text.weight, 0);
    assert.equal(text.anchor, "start");
    assert.equal(text.baseline, "at_y");
    assert.equal(text.native, undefined);
    assert.equal(text.fontContinuation, false);
    assert.equal(text.deviceRun, undefined);
    assert.equal(text.toString(), "TextDraw(x=10.0, y=50.0, content='Hello')");
  });

  it("carries every optional font fact", () => {
    const color = new Color(255, 0, 0);
    const native = new TextNative(900, 12, 4);
    const deviceRun = new TextRun(new DeviceRect(0, 0, 10, 10), new DevicePoint(1, 2), [9], 1);
    const text = new TextDraw(10, 50, 12, "Hello", {
      face: "Helvetica",
      color,
      rotation: -90,
      italic: true,
      underline: true,
      strikeout: true,
      weight: 700,
      anchor: "middle",
      baseline: "raised",
      native,
      fontContinuation: true,
      deviceRun,
    });
    assert.equal(text.face, "Helvetica");
    assert.ok(text.color.equals(color));
    assert.equal(text.rotation, -90);
    assert.equal(text.italic, true);
    assert.equal(text.underline, true);
    assert.equal(text.strikeout, true);
    assert.equal(text.weight, 700);
    assert.equal(text.anchor, "middle");
    assert.equal(text.baseline, "raised");
    assert.ok(text.native?.equals(native));
    assert.equal(text.fontContinuation, true);
    assert.ok(text.deviceRun?.equals(deviceRun));

    assert.ok(text.equals(text.clone()));
    assert.ok(!text.equals(new TextDraw(10, 50, 12, "Hello")));
  });

  it("rejects unknown anchors, baselines and non-integer values", () => {
    assert.throws(
      () => new TextDraw(0, 0, 10, "x", { anchor: "center" as "start" }),
      (error: unknown) => {
        assert.ok(error instanceof EikogramError);
        assert.match(error.message, /unknown text anchor/);
        return true;
      },
    );
    assert.throws(
      () => new TextDraw(0, 0, 10, "x", { baseline: "top" as "at_y" }),
      /unknown baseline mode/,
    );
    assert.throws(() => new TextDraw(0, 0, 10, "x", { rotation: 1.5 }), /rotation/);
    assert.throws(() => new TextDraw(0, 0, 10, "x", { weight: 1.5 }), /weight/);
  });
});

describe("Raster", () => {
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);

  it("carries a PNG payload", () => {
    const raster = Raster.png(png);
    assert.equal(raster.format, "png");
    assert.deepEqual(Array.from(raster.payload), [0x89, 0x50, 0x4e, 0x47]);
    assert.throws(() => raster.zeroPadded, (error: unknown) => {
      assert.ok(error instanceof EikogramError);
      assert.match(error.message, /png has no attribute 'zero_padded'/);
      return true;
    });
    assert.equal(raster.toString(), "Raster(format='png', payload_bytes=4)");
    assert.ok(raster.equals(Raster.png([0x89, 0x50, 0x4e, 0x47])));
    assert.ok(raster.clone().equals(raster));
  });

  it("carries a JPEG payload and its zero-padding flag", () => {
    const plain = Raster.jpeg([1, 2, 3]);
    assert.equal(plain.format, "jpeg");
    assert.equal(plain.zeroPadded, false);

    const padded = Raster.jpeg([1, 2, 3, 0], true);
    assert.equal(padded.zeroPadded, true);
    assert.ok(!plain.equals(padded));
    assert.ok(padded.clone().equals(padded));

    const built = new Raster("jpeg", [9, 8], true);
    assert.equal(built.format, "jpeg");
    assert.equal(built.zeroPadded, true);
    assert.deepEqual(Array.from(built.payload), [9, 8]);
  });

  it("rejects unknown formats and a padded PNG", () => {
    assert.throws(
      () => new Raster("gif" as "png", [1]),
      (error: unknown) => {
        assert.ok(error instanceof EikogramError);
        assert.match(error.message, /unknown raster format/);
        return true;
      },
    );
    assert.throws(
      () => new Raster("png", [1], true),
      /zero_padded only applies to the 'jpeg' format/,
    );
  });
});
