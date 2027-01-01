import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  Arrangement,
  Color,
  DeviceBrush,
  DevicePaint,
  DevicePen,
  DevicePoint,
  EikogramError,
  Fill,
  FillStyle,
  Gradient,
  GradientPoint,
  GradientStop,
  Matrix,
  PathPaint,
  Stroke,
  Width,
} from "../src/index.js";

describe("Color", () => {
  it("carries the three sRGB channels", () => {
    const red = new Color(255, 0, 0);
    assert.equal(red.red, 255);
    assert.equal(red.green, 0);
    assert.equal(red.blue, 0);
    assert.equal(red.toString(), "Color(red=255, green=0, blue=0)");

    assert.deepEqual(
      [Color.black().red, Color.black().green, Color.black().blue],
      [0, 0, 0],
    );
    assert.deepEqual(
      [Color.white().red, Color.white().green, Color.white().blue],
      [255, 255, 255],
    );
  });

  it("rejects out-of-range or non-integer channels", () => {
    assert.throws(() => new Color(256, 0, 0), (error: unknown) => {
      assert.ok(error instanceof EikogramError);
      assert.match(error.message, /red/);
      return true;
    });
    assert.throws(() => new Color(0, -1, 0), /green/);
    assert.throws(() => new Color(0, 0, 1.5), /blue/);
    assert.throws(() => new Color(Number.NaN, 0, 0), /red/);
  });

  it("compares and clones by value", () => {
    const red = new Color(255, 0, 0);
    assert.ok(red.equals(new Color(255, 0, 0)));
    assert.ok(!red.equals(Color.black()));
    assert.ok(!red.equals("255,0,0"));
    assert.ok(red.clone().equals(red));
  });
});

describe("Gradient family", () => {
  const red = new Color(255, 0, 0);
  const blue = new Color(0, 0, 255);

  it("GradientPoint and GradientStop are values", () => {
    const point = new GradientPoint(0.25, 0.75);
    assert.equal(point.x, 0.25);
    assert.equal(point.y, 0.75);
    assert.ok(point.equals(new GradientPoint(0.25, 0.75)));
    assert.ok(!point.equals(new GradientPoint(0.25, 0)));
    assert.ok(point.clone().equals(point));

    const stop = new GradientStop(1.0, blue, 0.5);
    assert.equal(stop.offset, 1.0);
    assert.ok(stop.color.equals(blue));
    assert.equal(stop.alpha, 0.5);
    assert.ok(new GradientStop(0, red).alpha === 1);
    const opaque = GradientStop.opaque(0.0, red);
    assert.equal(opaque.alpha, 1);
    assert.ok(opaque.color.equals(red));
    assert.ok(stop.equals(new GradientStop(1.0, blue, 0.5)));
    assert.ok(!stop.equals(opaque));
    assert.ok(stop.toString().includes("GradientStop("));
  });

  it("builds a linear gradient with defaults and options", () => {
    const start = new GradientPoint(0, 0);
    const end = new GradientPoint(1, 0);
    const stops = [GradientStop.opaque(0, red), new GradientStop(1, blue, 0.25)];
    const gradient = Gradient.linear(start, end, stops);

    assert.equal(gradient.kind, "linear");
    assert.equal(gradient.units, "object_bounding_box");
    assert.equal(gradient.spread, "pad");
    assert.equal(gradient.transform, undefined);
    assert.ok(gradient.start.equals(start));
    assert.ok(gradient.end.equals(end));
    assert.equal(gradient.stops.length, 2);
    assert.equal(gradient.stops[1].alpha, 0.25);
    assert.ok(gradient.stops[0].color.equals(red));
    assert.equal(gradient.toString(), "Gradient(kind='linear', units='object_bounding_box', spread='pad', stops=2)");

    // The stops and points passed in stay usable: the constructor clones them.
    assert.equal(stops[0].offset, 0);
    assert.equal(start.x, 0);

    const transform = Matrix.identity();
    const styled = Gradient.linear(start, end, stops, {
      units: "user_space_on_use",
      spread: "reflect",
      transform,
    });
    assert.equal(styled.units, "user_space_on_use");
    assert.equal(styled.spread, "reflect");
    assert.ok(styled.transform?.equals(transform));
    assert.equal(transform.m11, 1);

    assert.throws(() => gradient.center, (error: unknown) => {
      assert.ok(error instanceof EikogramError);
      assert.match(error.message, /linear has no attribute 'center'/);
      return true;
    });
    assert.throws(() => gradient.radius, /linear has no attribute 'radius'/);
    assert.throws(() => gradient.focal, /linear has no attribute 'focal'/);
  });

  it("builds a radial gradient with an optional focal circle", () => {
    const center = new GradientPoint(0.5, 0.5);
    const stops = [GradientStop.opaque(0, red), GradientStop.opaque(1, blue)];
    const gradient = Gradient.radial(center, 0.5, stops);

    assert.equal(gradient.kind, "radial");
    assert.ok(gradient.center.equals(center));
    assert.equal(gradient.radius, 0.5);
    assert.equal(gradient.focal, undefined);
    assert.equal(gradient.focalRadius, undefined);
    assert.equal(gradient.units, "object_bounding_box");
    assert.equal(gradient.spread, "pad");

    const focused = Gradient.radial(center, 0.5, stops, {
      focal: new GradientPoint(0.25, 0.25),
      focalRadius: 0.1,
      units: "user_space_on_use",
      spread: "repeat",
    });
    assert.ok(focused.focal?.equals(new GradientPoint(0.25, 0.25)));
    assert.equal(focused.focalRadius, 0.1);
    assert.equal(focused.units, "user_space_on_use");
    assert.equal(focused.spread, "repeat");

    assert.throws(() => gradient.start, /radial has no attribute 'start'/);
    assert.throws(() => gradient.end, /radial has no attribute 'end'/);
  });

  it("rejects unknown units and spread names", () => {
    const point = new GradientPoint(0, 0);
    const stops = [GradientStop.opaque(0, red)];
    assert.throws(
      () => Gradient.linear(point, point, stops, { units: "pt" as never }),
      (error: unknown) => {
        assert.ok(error instanceof EikogramError);
        assert.match(error.message, /unknown gradient units/);
        return true;
      },
    );
    assert.throws(
      () => Gradient.linear(point, point, stops, { spread: "mirror" as "pad" }),
      /unknown gradient spread/,
    );
  });

  it("compares and clones gradients by value", () => {
    const point = new GradientPoint(0, 0);
    const gradient = Gradient.linear(point, new GradientPoint(1, 0), [GradientStop.opaque(0, red)]);
    assert.ok(gradient.equals(gradient.clone()));
    assert.ok(!gradient.equals(Gradient.linear(point, new GradientPoint(2, 0), [GradientStop.opaque(0, red)])));
    assert.ok(!gradient.equals(null));
  });
});

describe("FillStyle and Fill", () => {
  const red = new Color(255, 0, 0);

  it("builds every fill style kind", () => {
    const none = FillStyle.none();
    assert.equal(none.kind, "none");
    assert.equal(none.toString(), "FillStyle(kind='none')");

    const solid = FillStyle.solid(red);
    assert.equal(solid.kind, "solid");
    assert.ok(solid.color.equals(red));

    assert.equal(FillStyle.patternRef("pat").kind, "pattern");
    assert.equal(FillStyle.patternRef("pat").id, "pat");
    assert.equal(FillStyle.hatchRef("hatch").kind, "hatch");
    assert.equal(FillStyle.hatchRef("hatch").id, "hatch");

    const gradient = Gradient.linear(new GradientPoint(0, 0), new GradientPoint(1, 0), [
      GradientStop.opaque(0, red),
    ]);
    const style = FillStyle.fromGradient(gradient);
    assert.equal(style.kind, "gradient");
    assert.ok(style.gradient.equals(gradient));

    assert.throws(() => none.color, /none has no attribute 'color'/);
    assert.throws(() => none.id, /none has no attribute 'id'/);
    assert.throws(() => solid.id, /solid has no attribute 'id'/);
    assert.throws(() => FillStyle.patternRef("p").color, /pattern has no attribute 'color'/);
    assert.throws(() => solid.gradient, /solid has no attribute 'gradient'/);
  });

  it("builds fills with opacity and a copy-on-write withOpacity", () => {
    assert.equal(Fill.none().kind, "none");
    assert.equal(Fill.none().opacity, 1);

    const fill = Fill.solid(red);
    assert.equal(fill.kind, "solid");
    assert.equal(fill.opacity, 1);
    assert.ok(fill.color.equals(red));
    assert.ok(fill.style.equals(FillStyle.solid(red)));
    assert.equal(fill.toString(), "Fill(kind='solid')");

    const translucent = fill.withOpacity(0.5);
    assert.equal(translucent.opacity, 0.5);
    assert.equal(fill.opacity, 1);
    assert.equal(translucent.toString(), "Fill(kind='solid', opacity=0.5)");

    const custom = new Fill(FillStyle.hatchRef("h"), 0.25);
    assert.equal(custom.kind, "hatch");
    assert.equal(custom.id, "h");
    assert.equal(custom.opacity, 0.25);

    const gradient = Gradient.radial(new GradientPoint(0.5, 0.5), 0.5, [GradientStop.opaque(0, red)]);
    const gradientFill = Fill.fromGradient(gradient);
    assert.equal(gradientFill.kind, "gradient");
    assert.ok(gradientFill.gradient.equals(gradient));

    assert.throws(() => Fill.none().color, /none has no attribute 'color'/);
    assert.ok(fill.equals(Fill.solid(red)));
    assert.ok(!fill.equals(translucent));
    assert.ok(translucent.clone().equals(translucent));
  });
});

describe("Width", () => {
  it("builds every width form", () => {
    const onePixel = Width.onePixel();
    assert.equal(onePixel.kind, "one_pixel");
    assert.throws(() => onePixel.value, /one_pixel has no attribute 'value'/);

    assert.equal(Width.oneLegacy().kind, "one_legacy");
    assert.equal(Width.zero().kind, "zero");

    const scaled = Width.scaled(2.5);
    assert.equal(scaled.kind, "scaled");
    assert.equal(scaled.value, 2.5);

    const count = Width.count(3);
    assert.equal(count.kind, "count");
    assert.equal(count.value, 3);

    assert.ok(scaled.equals(Width.scaled(2.5)));
    assert.ok(!scaled.equals(Width.scaled(2)));
    assert.ok(scaled.clone().equals(scaled));
    assert.ok(scaled.toString().includes("scaled"));
  });

  it("rejects a non-integer count", () => {
    assert.throws(() => Width.count(1.5), (error: unknown) => {
      assert.ok(error instanceof EikogramError);
      assert.match(error.message, /count/);
      return true;
    });
  });
});

describe("Stroke", () => {
  const red = new Color(255, 0, 0);

  it("builds a solid stroke with optional dash, cap, join and opacity", () => {
    const stroke = Stroke.solid(red, Width.scaled(2), {
      dash: [4, 2],
      cap: "round",
      join: "miter",
      miterLimit: 10,
      opacity: 0.5,
    });
    assert.equal(stroke.kind, "solid");
    assert.ok(stroke.color.equals(red));
    assert.equal(stroke.width.kind, "scaled");
    assert.equal(stroke.width.value, 2);
    assert.deepEqual(stroke.dash, [4, 2]);
    assert.equal(stroke.cap, "round");
    assert.equal(stroke.join, "miter");
    assert.equal(stroke.miterLimit, 10);
    assert.equal(stroke.opacity, 0.5);
    assert.equal(stroke.toString(), "Stroke(kind='solid')");

    // Mutating the returned dash array does not affect the stroke.
    stroke.dash?.push(99);
    assert.deepEqual(stroke.dash, [4, 2]);

    const plain = Stroke.solid(red, Width.onePixel());
    assert.equal(plain.dash, undefined);
    assert.equal(plain.cap, undefined);
    assert.equal(plain.join, undefined);
    assert.equal(plain.miterLimit, undefined);
    assert.equal(plain.opacity, 1);
  });

  it("enforces the miter-limit rules", () => {
    assert.throws(
      () => Stroke.solid(red, Width.scaled(1), { join: "miter" }),
      (error: unknown) => {
        assert.ok(error instanceof EikogramError);
        assert.match(error.message, /miter/);
        return true;
      },
    );
    assert.throws(
      () => Stroke.solid(red, Width.scaled(1), { join: "round", miterLimit: 4 }),
      /miter_limit only applies to join='miter'/,
    );
    assert.throws(
      () => Stroke.solid(red, Width.scaled(1), { cap: "flat" as "round" }),
      /unknown line cap/,
    );
    assert.throws(
      () => Stroke.solid(red, Width.scaled(1), { join: "sharp" as "round" }),
      /unknown line join/,
    );
    const miter = Stroke.solid(red, Width.scaled(1), { join: "miter", miterLimit: 4 });
    assert.equal(miter.join, "miter");
    assert.equal(miter.miterLimit, 4);
  });

  it("builds the quirk variants and rejects absent fields", () => {
    const suppressed = Stroke.noneWithZeroWidth();
    assert.equal(suppressed.kind, "none_with_zero_width");
    assert.throws(() => suppressed.color, /none_with_zero_width has no attribute 'color'/);
    assert.throws(() => suppressed.width, /none_with_zero_width has no attribute 'width'/);

    const fallback = Stroke.fromFill(red);
    assert.equal(fallback.kind, "from_fill");
    assert.ok(fallback.color.equals(red));
    assert.throws(() => fallback.width, /from_fill has no attribute 'width'/);
    assert.throws(() => fallback.dash, /from_fill has no attribute 'dash'/);
  });

  it("compares and clones by value", () => {
    const a = Stroke.solid(red, Width.scaled(2), { dash: [1, 2], cap: "square" });
    const b = Stroke.solid(red, Width.scaled(2), { dash: [1, 2], cap: "square" });
    assert.ok(a.equals(b));
    assert.ok(!a.equals(Stroke.solid(red, Width.scaled(2), { dash: [1, 2], cap: "butt" })));
    assert.ok(a.clone().equals(a));
  });
});

describe("PathPaint and Arrangement", () => {
  const red = new Color(255, 0, 0);

  it("defaults to an empty, fully opaque paint", () => {
    const paint = new PathPaint();
    assert.equal(paint.fill, undefined);
    assert.equal(paint.stroke, undefined);
    assert.equal(paint.clip, undefined);
    assert.equal(paint.strokeFromFill, false);
    assert.equal(paint.opacity, 1);
    assert.equal(paint.toString(), "PathPaint(fill=false, stroke=false, clip=undefined)");
  });

  it("carries fill, stroke, clip id, flag and opacity", () => {
    const fill = Fill.solid(red);
    const stroke = Stroke.solid(red, Width.scaled(2));
    const paint = new PathPaint({ fill, stroke, clip: 7, strokeFromFill: true, opacity: 0.5 });
    assert.ok(paint.fill?.equals(fill));
    assert.ok(paint.stroke?.equals(stroke));
    assert.equal(paint.clip, 7);
    assert.equal(paint.strokeFromFill, true);
    assert.equal(paint.opacity, 0.5);

    // The fill and stroke stay usable: the constructor clones its handles.
    assert.equal(fill.kind, "solid");
    assert.equal(stroke.kind, "solid");

    assert.ok(paint.equals(new PathPaint({ fill, stroke, clip: 7, strokeFromFill: true, opacity: 0.5 })));
    assert.ok(!paint.equals(new PathPaint({ fill })));
    assert.ok(paint.clone().equals(paint));
  });

  it("builds every arrangement family", () => {
    assert.equal(Arrangement.regionStrokeFirst().kind, "region_stroke_first");
    assert.equal(Arrangement.regionFillFirst().kind, "region_fill_first");
    assert.equal(Arrangement.deferredPath().kind, "deferred_path");
    assert.equal(Arrangement.formClosed().kind, "form_closed");
    assert.equal(Arrangement.attrMap().kind, "attr_map");
    assert.equal(Arrangement.solidRectFill().kind, "solid_rect_fill");
    assert.equal(Arrangement.bareShape().kind, "bare_shape");

    const open = Arrangement.contourOpen();
    assert.equal(open.kind, "contour_open");
    assert.equal(open.leadingFillSpace, false);
    assert.equal(Arrangement.contourOpen(true).leadingFillSpace, true);
    assert.throws(() => Arrangement.deferredPath().leadingFillSpace, /deferred_path has no attribute/);

    assert.ok(Arrangement.deferredPath().equals(Arrangement.deferredPath()));
    assert.ok(!Arrangement.contourOpen(true).equals(Arrangement.contourOpen(false)));
    assert.ok(open.clone().equals(open));
    assert.ok(open.toString().includes("contour_open"));
  });
});

describe("Device paint", () => {
  const red = new Color(255, 0, 0);

  it("carries a resolved device pen", () => {
    const pen = new DevicePen(2, new DevicePoint(10, 20), red);
    assert.equal(pen.style, 2);
    assert.ok(pen.width.equals(new DevicePoint(10, 20)));
    assert.ok(pen.color.equals(red));
    assert.ok(pen.equals(new DevicePen(2, new DevicePoint(10, 20), red)));
    assert.ok(pen.clone().equals(pen));
    assert.ok(pen.toString().startsWith("DevicePen("));
    assert.throws(() => new DevicePen(-1, new DevicePoint(1, 1), red), /style/);
  });

  it("builds solid and pattern device brushes", () => {
    const solid = DeviceBrush.solid(1, red);
    assert.equal(solid.kind, "solid");
    assert.equal(solid.style, 1);
    assert.ok(solid.color.equals(red));
    assert.throws(() => solid.id, /solid has no attribute 'id'/);

    const pattern = DeviceBrush.pattern("pat-1");
    assert.equal(pattern.kind, "pattern");
    assert.equal(pattern.id, "pat-1");
    assert.throws(() => pattern.style, /pattern has no attribute 'style'/);
    assert.throws(() => pattern.color, /pattern has no attribute 'color'/);

    assert.ok(solid.equals(DeviceBrush.solid(1, red)));
    assert.ok(!solid.equals(pattern));
    assert.ok(pattern.clone().equals(pattern));
  });

  it("carries a resolved device paint", () => {
    const empty = new DevicePaint();
    assert.equal(empty.pen, undefined);
    assert.equal(empty.brush, undefined);
    assert.equal(empty.miterLimit, undefined);
    assert.equal(empty.toString(), "DevicePaint(pen=false, brush=false, miter_limit=undefined)");

    const pen = new DevicePen(1, new DevicePoint(1, 1), red);
    const brush = DeviceBrush.solid(2, red);
    const paint = new DevicePaint({ pen, brush, miterLimit: 4 });
    assert.ok(paint.pen?.equals(pen));
    assert.ok(paint.brush?.equals(brush));
    assert.equal(paint.miterLimit, 4);

    assert.ok(paint.equals(new DevicePaint({ pen, brush, miterLimit: 4 })));
    assert.ok(!paint.equals(empty));
    assert.ok(paint.clone().equals(paint));
  });
});
