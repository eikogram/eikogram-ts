import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  Arrangement,
  BareRect,
  Canvas,
  ClipDef,
  ClipShape,
  Color,
  DeviceRect,
  Draw,
  DrawBody,
  Drawing,
  EikogramError,
  Fill,
  Gradient,
  GradientPoint,
  GradientStop,
  HatchPatternDef,
  ImageDraw,
  Item,
  LossError,
  LossReport,
  Matrix,
  PathDraw,
  PathGeometry,
  PathPaint,
  PathProgram,
  Preamble,
  Raster,
  RasterPatternDef,
  Segment,
  ShapeDraw,
  Stroke,
  TextDraw,
  Width,
} from "../src/index.js";

// The examples from README.md, exercised end to end.

describe("README examples", () => {
  it("colour, fill, stroke and paint", () => {
    const red = new Color(255, 0, 0);
    const fill = Fill.solid(red); // fill.kind === "solid"
    const stroke = Stroke.solid(red, Width.scaled(2), {
      dash: [4, 2],
      cap: "round",
      join: "miter",
      miterLimit: 10,
    });
    const paint = new PathPaint({ fill, stroke });

    assert.equal(paint.fill?.color.equals(red), true);
    assert.equal(paint.stroke?.width.equals(Width.scaled(2)), true);
    assert.equal(paint.stroke?.join, "miter");
    assert.equal(paint.stroke?.miterLimit, 10);
  });

  it("gradients", () => {
    const gradient = Gradient.linear(
      new GradientPoint(0, 0),
      new GradientPoint(1, 0),
      [
        GradientStop.opaque(0, new Color(255, 0, 0)),
        new GradientStop(1, new Color(0, 0, 255), 0.5),
      ],
    );
    assert.equal(gradient.kind, "linear");
    assert.equal(gradient.units, "object_bounding_box");
    assert.equal(gradient.spread, "pad");
    assert.equal(gradient.end.equals(new GradientPoint(1, 0)), true);
    assert.deepEqual(gradient.stops.map((stop) => stop.alpha), [1, 0.5]);

    const gradientFill = Fill.fromGradient(gradient);
    assert.equal(gradientFill.kind, "gradient");
    assert.equal(gradientFill.gradient.equals(gradient), true);
    assert.equal(gradientFill.withOpacity(0.5).opacity, 0.5);

    const radial = Gradient.radial(
      new GradientPoint(0.5, 0.5),
      0.5,
      [GradientStop.opaque(0, new Color(255, 0, 0))],
      {
        focal: new GradientPoint(0.25, 0.25),
        focalRadius: 0.1,
        units: "user_space_on_use",
        spread: "reflect",
      },
    );
    assert.equal(radial.kind, "radial");
    assert.equal(radial.focal?.equals(new GradientPoint(0.25, 0.25)), true);
    assert.equal(radial.units, "user_space_on_use");
  });

  it("shapes, paths and geometry", () => {
    const rect = ShapeDraw.rect(10, 20, 100, 50);
    assert.equal(rect.kind, "rect");
    assert.deepEqual([rect.x, rect.y, rect.width, rect.height], [10, 20, 100, 50]);

    const ellipse = ShapeDraw.ellipse(5, 5, 4, 3);
    assert.deepEqual([ellipse.cx, ellipse.cy, ellipse.rx, ellipse.ry], [5, 5, 4, 3]);

    const geometry = new PathGeometry("tuple", [
      Segment.moveTo(0, 0),
      Segment.cubicTo(10, 0, 20, 10, 20, 20),
      Segment.close(),
    ]);
    assert.equal(geometry.join, "tuple");
    assert.deepEqual(
      geometry.segments.map((segment) => segment.kind),
      ["move_to", "cubic_to", "close"],
    );
    geometry.push(Segment.lineTo(0, 10));
    assert.equal(geometry.segments.length, 4);

    const path = new PathDraw(geometry, PathProgram.polygon());
    assert.equal(path.program?.kind, "polygon");
    assert.equal(path.geometry.equals(geometry), true);

    const matrix = Matrix.identity();
    assert.equal(matrix.equals(new Matrix(1, 0, 0, 1, 0, 0)), true);
  });

  it("building a drawing", () => {
    const red = new Color(255, 0, 0);
    const drawing = new Drawing(new Canvas(100, 50, { preamble: new Preamble(10, 5) }), [
      Item.fromDraw(
        new Draw({
          paint: new PathPaint({ fill: Fill.solid(red) }),
          arrangement: Arrangement.deferredPath(),
          body: DrawBody.fromShape(ShapeDraw.rect(0, 0, 80, 40)),
        }),
      ),
      Item.groupOpen(Matrix.identity()),
      Item.groupClose(),
    ]);

    assert.equal(drawing.canvas.width, 100);
    assert.equal(drawing.canvas.preamble.equals(new Preamble(10, 5)), true);
    assert.equal(drawing.length, 3);
    assert.deepEqual(
      drawing.items.map((item) => item.kind),
      ["draw", "group_open", "group_close"],
    );
    assert.equal(drawing.items[0].draw.body.shape.width, 80);
    assert.equal(drawing.items[0].draw.paint.fill?.color.equals(red), true);
    assert.equal(drawing.items[0].draw.arrangement.kind, "deferred_path");

    drawing.push(Item.statePush());
    drawing.extend([Item.statePop(), Item.clipReset()]);
    assert.equal(drawing.length, 6);
  });

  it("text, images, clips and patterns", () => {
    const text = new TextDraw(10, 50, 12, "Hello", {
      face: "Helvetica",
      color: Color.black(),
      anchor: "middle",
      baseline: "raised",
    });
    assert.equal(text.content, "Hello");
    assert.equal(text.anchor, "middle");
    assert.equal(text.color.equals(Color.black()), true);

    const raster = Raster.png(new Uint8Array([0x89, 0x50, 0x4e, 0x47]));
    assert.equal(raster.format, "png");
    const image = ImageDraw.calibrated(raster, 30, 20, 5, 5);
    assert.equal(image.kind, "calibrated");
    assert.deepEqual([image.x, image.y, image.width, image.height], [5, 5, 30, 20]);

    const clip = new ClipDef(1, ClipShape.bounds(new PathGeometry()));
    const draw = new Draw({
      paint: new PathPaint({ fill: Fill.solid(Color.black()), clip: 1 }),
      body: DrawBody.fromText(text),
    });
    const items = [
      Item.defineClip(clip),
      Item.defineRasterPattern(new RasterPatternDef(1, raster, 8, 8)),
      Item.defineHatchPattern(new HatchPatternDef("hatch", "cross", Color.black(), Color.white())),
      Item.clipRectangle(new DeviceRect(0, 0, 100, 50)),
      Item.fromDraw(draw),
      Item.clipFromPath(),
    ];
    const secondary = new Drawing(new Canvas(100, 50), items);
    assert.deepEqual(
      secondary.items.map((item) => item.kind),
      [
        "define_clip",
        "define_raster_pattern",
        "define_hatch_pattern",
        "clip_rectangle",
        "draw",
        "clip_from_path",
      ],
    );
    assert.equal(secondary.items[4].draw.body.text.content, "Hello");

    const rect = new BareRect("10", "20", "30", "40", "#ff0000");
    assert.equal(rect.fill, "#ff0000");
  });

  it("loss reports", () => {
    const report = LossReport.faithful();
    assert.equal(report.isFaithful, true);
    assert.equal(report.length, 0);
    assert.equal(report.toString(), "faithful projection");

    report.push("unsupported-element", "filter dropped");
    report.merge(LossReport.loss("clip", "clip approximated"));
    assert.equal(report.isFaithful, false);
    assert.deepEqual(
      report.entries.map((entry) => entry.code),
      ["unsupported-element", "clip"],
    );
    assert.equal(
      report.toString(),
      "unsupported-element: filter dropped; clip: clip approximated",
    );

    try {
      report.raiseForLoss();
      assert.fail("raiseForLoss must throw on a lossy report");
    } catch (error) {
      assert.ok(error instanceof LossError);
      assert.ok(error instanceof EikogramError);
      assert.equal(error.loss, report);
    }
  });

  it("errors", () => {
    try {
      Stroke.solid(Color.black(), Width.scaled(1), { join: "miter" });
      assert.fail("a miter join without a miterLimit must throw");
    } catch (error) {
      assert.ok(error instanceof EikogramError);
      assert.equal((error as Error).message, "join='miter' requires a miter_limit");
    }
  });
});
