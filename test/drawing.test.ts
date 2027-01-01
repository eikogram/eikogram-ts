import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  ArcForm,
  Arrangement,
  BareRect,
  Canvas,
  ClipDef,
  ClipShape,
  Color,
  DeviceBrush,
  DevicePaint,
  DevicePen,
  DevicePoint,
  DeviceRect,
  Draw,
  DrawBody,
  Drawing,
  EikogramError,
  Fill,
  HatchPatternDef,
  ImageDraw,
  Item,
  Matrix,
  PathDraw,
  PathGeometry,
  PathPaint,
  PathProgram,
  Preamble,
  Provenance,
  Raster,
  RasterPatternDef,
  Segment,
  ShapeDraw,
  Stroke,
  TextDraw,
  Width,
} from "../src/index.js";

const red = new Color(255, 0, 0);
const blue = new Color(0, 0, 255);

describe("Preamble and Canvas", () => {
  it("defaults the preamble to the origin and the canvas to the Rust default", () => {
    const preamble = new Preamble();
    assert.equal(preamble.tx, 0);
    assert.equal(preamble.ty, 0);
    assert.equal(new Preamble(10, 5).toString(), "Preamble(tx=10.0, ty=5.0)");

    const canvas = new Canvas(100, 50);
    assert.equal(canvas.width, 100);
    assert.equal(canvas.height, 50);
    assert.ok(canvas.preamble.equals(new Preamble(0, 0)));
    assert.equal(canvas.degenerateYRepair, false);
    assert.equal(canvas.aliasNamespace, false);
    assert.equal(canvas.scale, 1);
    assert.equal(canvas.toString(), "Canvas(width=100.0, height=50.0, scale=1)");
  });

  it("carries the canvas options", () => {
    const preamble = new Preamble(10, 5);
    const canvas = new Canvas(100, 50, {
      preamble,
      degenerateYRepair: true,
      aliasNamespace: true,
      scale: 8,
    });
    assert.ok(canvas.preamble.equals(preamble));
    assert.equal(canvas.degenerateYRepair, true);
    assert.equal(canvas.aliasNamespace, true);
    assert.equal(canvas.scale, 8);
    assert.ok(canvas.equals(canvas.clone()));
    assert.ok(!canvas.equals(new Canvas(100, 50)));
    assert.throws(() => new Canvas(100, 50, { scale: 1.5 }), /scale/);
    assert.throws(() => new Canvas(100, 50, { scale: -1 }), /scale/);
  });
});

describe("DevicePoint and DeviceRect", () => {
  it("carry integer device coordinates", () => {
    const point = new DevicePoint(10, -20);
    assert.equal(point.x, 10);
    assert.equal(point.y, -20);
    assert.equal(point.toString(), "DevicePoint(x=10, y=-20)");
    assert.ok(point.equals(new DevicePoint(10, -20)));
    assert.ok(point.clone().equals(point));

    const rect = new DeviceRect(0, 0, 100, 50);
    assert.equal(rect.left, 0);
    assert.equal(rect.top, 0);
    assert.equal(rect.right, 100);
    assert.equal(rect.bottom, 50);
    assert.equal(rect.toString(), "DeviceRect(left=0, top=0, right=100, bottom=50)");
    assert.ok(rect.equals(new DeviceRect(0, 0, 100, 50)));
    assert.ok(rect.clone().equals(rect));

    assert.throws(() => new DevicePoint(1.5, 0), /x/);
    assert.throws(() => new DeviceRect(0, 0, 10, 2.5), /bottom/);
  });
});

describe("Clip shapes and definitions", () => {
  it("builds bounds and path clip shapes", () => {
    const geometry = new PathGeometry("tuple", [Segment.moveTo(0, 0), Segment.lineTo(10, 10)]);
    const bounds = ClipShape.bounds(geometry);
    assert.equal(bounds.kind, "bounds");
    assert.ok(bounds.geometry.equals(geometry));
    assert.ok(bounds.equals(bounds.clone()));
    assert.equal(bounds.toString(), "ClipShape(kind='bounds')");

    const path = ClipShape.path(geometry);
    assert.equal(path.kind, "path");
    assert.ok(path.geometry.equals(geometry));
    assert.ok(!bounds.equals(path));
  });

  it("builds clip definitions with an id", () => {
    const shape = ClipShape.path(new PathGeometry());
    const clip = new ClipDef(3, shape);
    assert.equal(clip.id, 3);
    assert.ok(clip.shape.equals(shape));
    assert.equal(clip.kind, "path");
    assert.ok(clip.geometry.equals(new PathGeometry()));
    assert.equal(clip.toString(), "ClipDef(id=3, kind='path')");
    assert.ok(clip.equals(new ClipDef(3, shape)));
    assert.ok(!clip.equals(new ClipDef(4, shape)));
    assert.ok(clip.clone().equals(clip));
    assert.throws(() => new ClipDef(-1, shape), /id/);
  });
});

describe("RasterPatternDef and HatchPatternDef", () => {
  it("carries a raster pattern definition", () => {
    const raster = Raster.png([1, 2, 3]);
    const pattern = new RasterPatternDef(1, raster, 8, 8);
    assert.equal(pattern.id, 1);
    assert.ok(pattern.raster.equals(raster));
    assert.equal(pattern.width, 8);
    assert.equal(pattern.height, 8);
    assert.equal(pattern.toString(), "RasterPatternDef(id=1, width=8, height=8)");
    assert.ok(pattern.equals(new RasterPatternDef(1, Raster.png([1, 2, 3]), 8, 8)));
    assert.ok(pattern.clone().equals(pattern));
    assert.throws(() => new RasterPatternDef(1, raster, 8.5, 8), /width/);
  });

  it("carries a hatch pattern definition", () => {
    const hatch = new HatchPatternDef("hatch", "cross", red, blue);
    assert.equal(hatch.id, "hatch");
    assert.equal(hatch.style, "cross");
    assert.ok(hatch.foreground.equals(red));
    assert.ok(hatch.background?.equals(blue));
    assert.equal(hatch.toString(), "HatchPatternDef(id='hatch', style='cross')");
    assert.ok(hatch.equals(new HatchPatternDef("hatch", "cross", red, blue)));
    assert.ok(hatch.clone().equals(hatch));

    const transparent = new HatchPatternDef("h", "diagonal_cross", red);
    assert.equal(transparent.background, undefined);
    assert.deepEqual(
      ["horizontal", "vertical", "forward_diagonal", "back_diagonal", "cross", "diagonal_cross"].map(
        (style) => new HatchPatternDef("x", style as "cross", red).style,
      ),
      ["horizontal", "vertical", "forward_diagonal", "back_diagonal", "cross", "diagonal_cross"],
    );
    assert.throws(
      () => new HatchPatternDef("x", "plaid" as "cross", red),
      (error: unknown) => {
        assert.ok(error instanceof EikogramError);
        assert.match(error.message, /unknown hatch style/);
        return true;
      },
    );
  });
});

describe("BareRect and Provenance", () => {
  it("carries carried-text provenance rectangles", () => {
    const rect = new BareRect("10", "20", "30", "40", "#ff0000");
    assert.equal(rect.x, "10");
    assert.equal(rect.y, "20");
    assert.equal(rect.width, "30");
    assert.equal(rect.height, "40");
    assert.equal(rect.fill, "#ff0000");
    assert.equal(
      rect.toString(),
      "BareRect(x='10', y='20', width='30', height='40', fill='#ff0000')",
    );
    assert.ok(rect.equals(new BareRect("10", "20", "30", "40", "#ff0000")));
    assert.ok(rect.clone().equals(rect));
  });

  it("builds every provenance kind", () => {
    const rect = new BareRect("10", "20", "30", "40", "#ff0000");
    const rectText = Provenance.rectText(rect);
    assert.equal(rectText.kind, "rect_text");
    assert.ok(rectText.rect.equals(rect));
    assert.throws(() => rectText.color, /rect_text has no attribute 'color'/);

    const strokeColor = Provenance.strokeColor(blue);
    assert.equal(strokeColor.kind, "stroke_color");
    assert.ok(strokeColor.color.equals(blue));
    assert.throws(() => strokeColor.rect, /stroke_color has no attribute 'rect'/);

    const jpeg = Provenance.jpeg();
    assert.equal(jpeg.kind, "jpeg");
    assert.throws(() => jpeg.rect, /jpeg has no attribute 'rect'/);
    assert.throws(() => jpeg.color, /jpeg has no attribute 'color'/);

    assert.ok(rectText.equals(Provenance.rectText(new BareRect("10", "20", "30", "40", "#ff0000"))));
    assert.ok(!rectText.equals(jpeg));
    assert.ok(rectText.clone().equals(rectText));
    assert.equal(rectText.toString(), "Provenance(kind='rect_text')");
  });
});

describe("ShapeDraw", () => {
  it("builds the three shape kinds and exposes only their fields", () => {
    const rect = ShapeDraw.rect(10, 20, 100, 50);
    assert.equal(rect.kind, "rect");
    assert.equal(rect.x, 10);
    assert.equal(rect.y, 20);
    assert.equal(rect.width, 100);
    assert.equal(rect.height, 50);
    assert.equal(rect.toString(), "ShapeDraw(kind='rect')");
    assert.throws(() => rect.rx, /rect has no attribute 'rx'/);
    assert.throws(() => rect.cx, /rect has no attribute 'cx'/);

    const rounded = ShapeDraw.roundedRect(10, 20, 100, 50, 4, 5);
    assert.equal(rounded.kind, "rounded_rect");
    assert.equal(rounded.x, 10);
    assert.equal(rounded.y, 20);
    assert.equal(rounded.width, 100);
    assert.equal(rounded.height, 50);
    assert.equal(rounded.rx, 4);
    assert.equal(rounded.ry, 5);
    assert.throws(() => rounded.cx, /rounded_rect has no attribute 'cx'/);

    const ellipse = ShapeDraw.ellipse(5, 5, 4, 3);
    assert.equal(ellipse.kind, "ellipse");
    assert.equal(ellipse.cx, 5);
    assert.equal(ellipse.cy, 5);
    assert.equal(ellipse.rx, 4);
    assert.equal(ellipse.ry, 3);
    assert.throws(() => ellipse.x, /ellipse has no attribute 'x'/);
    assert.throws(() => ellipse.width, /ellipse has no attribute 'width'/);

    assert.ok(rect.equals(ShapeDraw.rect(10, 20, 100, 50)));
    assert.ok(!rect.equals(rounded));
    assert.ok(rect.clone().equals(rect));
  });
});

describe("PathDraw, PathProgram and ArcForm", () => {
  it("builds path draws with and without a program", () => {
    const geometry = new PathGeometry("tuple", [Segment.moveTo(0, 0)]);
    const plain = new PathDraw(geometry);
    assert.ok(plain.geometry.equals(geometry));
    assert.equal(plain.program, undefined);
    assert.equal(plain.toString(), "PathDraw(segments=1, program=false)");
    assert.equal(plain.program, undefined);

    const path = new PathDraw(geometry, PathProgram.polygon());
    assert.equal(path.program?.kind, "polygon");
    assert.equal(path.toString(), "PathDraw(segments=1, program=true)");
    assert.ok(path.equals(new PathDraw(geometry, PathProgram.polygon())));
    assert.ok(path.clone().equals(path));
  });

  it("builds every path program kind and reads their fields", () => {
    assert.equal(PathProgram.polygon().kind, "polygon");
    assert.equal(PathProgram.polyline().kind, "polyline");
    assert.equal(PathProgram.curvesPerContour().kind, "curves_per_contour");
    assert.equal(PathProgram.lineFromCurrent().kind, "line_from_current");
    assert.equal(PathProgram.curveFromCurrent().kind, "curve_from_current");
    assert.equal(PathProgram.segments().kind, "segments");

    const multi = PathProgram.multiContour(true);
    assert.equal(multi.kind, "multi_contour");
    assert.equal(multi.closed, true);
    assert.equal(PathProgram.multiContour(false).closed, false);
    assert.throws(() => PathProgram.polygon().closed, /polygon has no attribute 'closed'/);

    const figure = PathProgram.figure("stroke_fill", { pending: true, closedRegions: true });
    assert.equal(figure.kind, "figure");
    assert.equal(figure.paint, "stroke_fill");
    assert.equal(figure.pending, true);
    assert.equal(figure.closedRegions, true);
    const plainFigure = PathProgram.figure("fill");
    assert.equal(plainFigure.paint, "fill");
    assert.equal(plainFigure.pending, false);
    assert.equal(plainFigure.closedRegions, false);
    assert.throws(
      () => PathProgram.figure("outline" as "fill"),
      (error: unknown) => {
        assert.ok(error instanceof EikogramError);
        assert.match(error.message, /unknown figure paint/);
        return true;
      },
    );
    assert.throws(() => PathProgram.polygon().paint, /polygon has no attribute 'paint'/);

    const blit = PathProgram.blit(new DevicePoint(30, 40));
    assert.equal(blit.kind, "blit");
    assert.ok(blit.extent.equals(new DevicePoint(30, 40)));
    assert.throws(() => blit.prefix, /blit has no attribute 'prefix'/);

    const bezier = PathProgram.polyBezier(new DevicePoint(1, 2));
    assert.equal(bezier.kind, "poly_bezier");
    assert.ok(bezier.prefix?.equals(new DevicePoint(1, 2)));
    const bezierPlain = PathProgram.polyBezier();
    assert.equal(bezierPlain.prefix, undefined);

    const arc = new ArcForm(
      "arc",
      true,
      new DevicePoint(0, 0),
      new DevicePoint(10, 10),
      new DeviceRect(0, 0, 10, 10),
      new DevicePoint(10, 0),
      new DevicePoint(0, 10),
    );
    const circular = PathProgram.circular(arc);
    assert.equal(circular.kind, "circular");
    assert.ok(circular.arcForm.equals(arc));
    assert.throws(() => circular.extent, /circular has no attribute 'extent'/);

    assert.ok(multi.equals(PathProgram.multiContour(true)));
    assert.ok(!multi.equals(PathProgram.multiContour(false)));
    assert.ok(multi.clone().equals(multi));
    assert.ok(multi.toString().includes("multi_contour"));
  });

  it("builds ArcForm values and rejects an unknown kind", () => {
    const prefix = new DevicePoint(0, 0);
    const finish = new DevicePoint(10, 10);
    const arcBox = new DeviceRect(0, 0, 10, 10);
    const start = new DevicePoint(10, 0);
    const end = new DevicePoint(0, 10);
    const arc = new ArcForm("pie", false, prefix, finish, arcBox, start, end);
    assert.equal(arc.kind, "pie");
    assert.equal(arc.clockwise, false);
    assert.ok(arc.prefix.equals(prefix));
    assert.ok(arc.finish.equals(finish));
    assert.ok(arc.arcBox.equals(arcBox));
    assert.ok(arc.start.equals(start));
    assert.ok(arc.end.equals(end));
    assert.equal(arc.toString(), "ArcForm(kind='pie', clockwise=false)");
    assert.ok(arc.equals(arc.clone()));
    assert.throws(
      () => new ArcForm("wedge" as "arc", true, prefix, finish, arcBox, start, end),
      /unknown arc kind/,
    );
  });
});

describe("ImageDraw", () => {
  const raster = Raster.png([1, 2, 3]);

  it("builds every placement family", () => {
    const calibrated = ImageDraw.calibrated(raster, 30, 20, 5, 5);
    assert.equal(calibrated.kind, "calibrated");
    assert.ok(calibrated.raster.equals(raster));
    assert.deepEqual([calibrated.x, calibrated.y, calibrated.width, calibrated.height], [5, 5, 30, 20]);
    assert.throws(() => calibrated.bounds, /calibrated has no attribute 'bounds'/);
    assert.equal(calibrated.toString(), "ImageDraw(kind='calibrated')");

    const placed = ImageDraw.placed(raster, 1, 2, 3, 4);
    assert.equal(placed.kind, "placed");
    assert.deepEqual([placed.x, placed.y, placed.width, placed.height], [1, 2, 3, 4]);

    const body = ImageDraw.bodyBounds(raster, 1, 2.5, 3, 4);
    assert.equal(body.kind, "body_bounds");
    assert.deepEqual([body.x, body.y, body.width, body.height], [1, 2.5, 3, 4]);
    assert.throws(() => ImageDraw.bodyBounds(raster, 1.5, 2, 3, 4), /x/);

    const bounds = new DeviceRect(0, 0, 8, 8);
    const destination = new DevicePoint(10, 20);
    const extent = new DevicePoint(30, 40);
    const device = ImageDraw.device(raster, bounds, destination, extent);
    assert.equal(device.kind, "device");
    assert.ok(device.bounds.equals(bounds));
    assert.ok(device.destination.equals(destination));
    assert.ok(device.extent.equals(extent));
    assert.throws(() => device.x, /device has no attribute 'x'/);
    assert.throws(() => device.width, /device has no attribute 'width'/);

    assert.ok(calibrated.equals(ImageDraw.calibrated(raster, 30, 20, 5, 5)));
    assert.ok(!calibrated.equals(placed));
    assert.ok(calibrated.clone().equals(calibrated));
  });
});

describe("DrawBody", () => {
  it("builds every body kind and exposes only its payload", () => {
    const shape = ShapeDraw.ellipse(5, 5, 4, 3);
    const shapeBody = DrawBody.fromShape(shape);
    assert.equal(shapeBody.kind, "shape");
    assert.ok(shapeBody.shape.equals(shape));
    assert.throws(() => shapeBody.path, /shape has no attribute 'path'/);

    const geometry = new PathGeometry("tuple", [Segment.moveTo(0, 0)]);
    const pathBody = DrawBody.fromPath(new PathDraw(geometry, PathProgram.polygon()));
    assert.equal(pathBody.kind, "path");
    assert.equal(pathBody.path.program?.kind, "polygon");

    const text = new TextDraw(1, 2, 10, "hi");
    const textBody = DrawBody.fromText(text);
    assert.equal(textBody.kind, "text");
    assert.ok(textBody.text.equals(text));
    assert.throws(() => textBody.image, /text has no attribute 'image'/);

    const image = ImageDraw.calibrated(Raster.png([1]), 1, 1, 0, 0);
    const imageBody = DrawBody.fromImage(image);
    assert.equal(imageBody.kind, "image");
    assert.ok(imageBody.image.equals(image));

    const bare = new BareRect("1", "2", "3", "4", "#000000");
    const bareBody = DrawBody.fromBareRect(bare);
    assert.equal(bareBody.kind, "bare_rect");
    assert.ok(bareBody.bareRect.equals(bare));
    assert.throws(() => bareBody.shape, /bare_rect has no attribute 'shape'/);

    assert.ok(shapeBody.equals(DrawBody.fromShape(shape)));
    assert.ok(!shapeBody.equals(pathBody));
    assert.ok(shapeBody.clone().equals(shapeBody));
    assert.equal(shapeBody.toString(), "DrawBody(kind='shape')");
  });
});

describe("Draw", () => {
  it("defaults to the Rust Draw::default()", () => {
    const draw = new Draw();
    assert.equal(draw.paint.fill, undefined);
    assert.equal(draw.paint.stroke, undefined);
    assert.equal(draw.arrangement.kind, "region_fill_first");
    assert.equal(draw.body.kind, "shape");
    assert.equal(draw.body.shape.kind, "rect");
    assert.deepEqual(
      [draw.body.shape.x, draw.body.shape.y, draw.body.shape.width, draw.body.shape.height],
      [0, 0, 0, 0],
    );
    assert.equal(draw.origin, undefined);
    assert.equal(draw.scale, undefined);
    assert.equal(draw.clipBracket, undefined);
    assert.equal(draw.clipJoin, false);
    assert.equal(draw.worldTransform, undefined);
    assert.equal(draw.provenance, undefined);
    assert.equal(draw.devicePaint, undefined);
    assert.equal(draw.toString(), "Draw(body='shape')");
    assert.ok(draw.equals(new Draw()));
  });

  it("carries every lowering fact", () => {
    const paint = new PathPaint({ fill: Fill.solid(red), clip: 1 });
    const arrangement = Arrangement.deferredPath();
    const body = DrawBody.fromShape(ShapeDraw.rect(0, 0, 80, 40));
    const origin = new DevicePoint(5, 6);
    const clipBracket = new DeviceRect(0, 0, 100, 50);
    const worldTransform = Matrix.identity();
    const provenance = Provenance.strokeColor(blue);
    const devicePaint = new DevicePaint({
      pen: new DevicePen(1, new DevicePoint(1, 1), red),
      brush: DeviceBrush.solid(2, red),
      miterLimit: 4,
    });

    const draw = new Draw({
      paint,
      arrangement,
      body,
      origin,
      scale: 2,
      clipBracket,
      clipJoin: true,
      worldTransform,
      provenance,
      devicePaint,
    });
    assert.ok(draw.paint.equals(paint));
    assert.equal(draw.arrangement.kind, "deferred_path");
    assert.equal(draw.body.shape.kind, "rect");
    assert.equal(draw.body.shape.width, 80);
    assert.ok(draw.origin?.equals(origin));
    assert.equal(draw.scale, 2);
    assert.ok(draw.clipBracket?.equals(clipBracket));
    assert.equal(draw.clipJoin, true);
    assert.ok(draw.worldTransform?.equals(worldTransform));
    assert.equal(draw.provenance?.kind, "stroke_color");
    assert.ok(draw.devicePaint?.equals(devicePaint));

    // The option values stay usable: the constructor clones its handles.
    assert.equal(paint.fill?.kind, "solid");
    assert.equal(body.shape.kind, "rect");
    assert.equal(arrangement.kind, "deferred_path");

    assert.ok(!draw.equals(new Draw({ paint })));
    assert.ok(draw.clone().equals(draw));
    assert.throws(() => new Draw({ scale: 1.5 }), /scale/);
  });
});

describe("Item", () => {
  it("builds every display-list item kind", () => {
    const transform = Matrix.identity();
    const groupOpen = Item.groupOpen(transform);
    assert.equal(groupOpen.kind, "group_open");
    assert.ok(groupOpen.transform.equals(transform));
    assert.throws(() => groupOpen.clip, /group_open has no attribute 'clip'/);
    assert.equal(groupOpen.toString(), "Item(kind='group_open')");

    assert.equal(Item.groupClose().kind, "group_close");
    assert.equal(Item.statePush().kind, "state_push");
    assert.equal(Item.statePop().kind, "state_pop");
    assert.equal(Item.clipReset().kind, "clip_reset");
    assert.equal(Item.clipFromPath().kind, "clip_from_path");

    const clip = new ClipDef(2, ClipShape.bounds(new PathGeometry()));
    const defineClip = Item.defineClip(clip);
    assert.equal(defineClip.kind, "define_clip");
    assert.ok(defineClip.clip.equals(clip));
    assert.throws(() => defineClip.transform, /define_clip has no attribute 'transform'/);

    const rasterPattern = new RasterPatternDef(1, Raster.png([1]), 4, 4);
    const defineRaster = Item.defineRasterPattern(rasterPattern);
    assert.equal(defineRaster.kind, "define_raster_pattern");
    assert.ok(defineRaster.rasterPattern.equals(rasterPattern));

    const hatchPattern = new HatchPatternDef("h", "vertical", red);
    const defineHatch = Item.defineHatchPattern(hatchPattern);
    assert.equal(defineHatch.kind, "define_hatch_pattern");
    assert.ok(defineHatch.hatchPattern.equals(hatchPattern));

    const rect = new DeviceRect(0, 0, 10, 10);
    const clipRectangle = Item.clipRectangle(rect);
    assert.equal(clipRectangle.kind, "clip_rectangle");
    assert.ok(clipRectangle.rect.equals(rect));
    assert.throws(() => clipRectangle.draw, /clip_rectangle has no attribute 'draw'/);

    const draw = new Draw({ body: DrawBody.fromShape(ShapeDraw.rect(0, 0, 1, 1)) });
    const fromDraw = Item.fromDraw(draw);
    assert.equal(fromDraw.kind, "draw");
    assert.ok(fromDraw.draw.equals(draw));
    assert.throws(() => fromDraw.rect, /draw has no attribute 'rect'/);

    assert.ok(fromDraw.equals(Item.fromDraw(draw)));
    assert.ok(!fromDraw.equals(groupOpen));
    assert.ok(fromDraw.clone().equals(fromDraw));
  });
});

describe("Drawing", () => {
  it("holds the canvas and an ordered, mutable display list", () => {
    const canvas = new Canvas(100, 50, { preamble: new Preamble(10, 5) });
    const empty = new Drawing(canvas);
    assert.equal(empty.length, 0);
    assert.deepEqual(empty.items, []);
    assert.ok(empty.canvas.equals(canvas));

    const draw = new Draw({
      paint: new PathPaint({ fill: Fill.solid(red) }),
      arrangement: Arrangement.deferredPath(),
      body: DrawBody.fromShape(ShapeDraw.rect(0, 0, 80, 40)),
    });
    const drawItem = Item.fromDraw(draw);
    const groupOpen = Item.groupOpen(Matrix.identity());
    const groupClose = Item.groupClose();

    const drawing = new Drawing(canvas, [drawItem, groupOpen, groupClose]);
    assert.equal(drawing.length, 3);
    assert.deepEqual(
      drawing.items.map((item) => item.kind),
      ["draw", "group_open", "group_close"],
    );

    // The constructor clones: the items and canvas remain usable.
    assert.equal(drawItem.kind, "draw");
    assert.equal(canvas.width, 100);

    // items is a fresh array copy.
    const items = drawing.items;
    items.pop();
    assert.equal(drawing.length, 3);

    drawing.push(Item.statePush());
    drawing.extend([Item.statePop(), Item.clipReset()]);
    assert.equal(drawing.length, 6);
    assert.deepEqual(
      [...drawing].map((item) => item.kind),
      ["draw", "group_open", "group_close", "state_push", "state_pop", "clip_reset"],
    );

    // push borrows its item; extend clones its items.
    const pushed = Item.statePush();
    drawing.push(pushed);
    assert.equal(pushed.kind, "state_push");
    assert.equal(drawing.length, 7);

    const same = new Drawing(
      new Canvas(100, 50, { preamble: new Preamble(10, 5) }),
      [Item.fromDraw(draw), groupOpen, groupClose, Item.statePush(), Item.statePop(), Item.clipReset(), Item.statePush()],
    );
    assert.ok(drawing.equals(same));
    assert.ok(!drawing.equals(new Drawing(canvas)));

    const copy = drawing.clone();
    assert.ok(copy.equals(drawing));
    copy.push(Item.clipFromPath());
    assert.equal(drawing.length, 7);
    assert.equal(copy.length, 8);
  });

  it("assembles a complete drawing through the public API", () => {
    const fill = Fill.solid(red);
    const stroke = Stroke.solid(red, Width.scaled(2), { cap: "round" });
    const paint = new PathPaint({ fill, stroke, clip: 1 });

    const geometry = new PathGeometry("tuple", [
      Segment.moveTo(0, 0),
      Segment.lineTo(10, 0),
      Segment.lineTo(10, 10),
      Segment.close(),
    ]);
    const pathDraw = new PathDraw(geometry, PathProgram.polygon());

    const text = new TextDraw(10, 50, 12, "Hello", {
      face: "Helvetica",
      color: red,
      anchor: "middle",
      baseline: "raised",
    });

    const clip = new ClipDef(1, ClipShape.bounds(new PathGeometry("tuple", [Segment.moveTo(0, 0)])));
    const raster = Raster.png([0x89, 0x50, 0x4e, 0x47]);
    const image = ImageDraw.calibrated(raster, 30, 20, 5, 5);

    const drawing = new Drawing(new Canvas(100, 50, { preamble: new Preamble(10, 5) }), [
      Item.defineClip(clip),
      Item.defineRasterPattern(new RasterPatternDef(1, raster, 8, 8)),
      Item.defineHatchPattern(new HatchPatternDef("hatch", "cross", red, blue)),
      Item.clipRectangle(new DeviceRect(0, 0, 100, 50)),
      Item.fromDraw(new Draw({ paint, arrangement: Arrangement.deferredPath(), body: DrawBody.fromPath(pathDraw) })),
      Item.fromDraw(new Draw({ paint: new PathPaint(), body: DrawBody.fromText(text) })),
      Item.fromDraw(new Draw({ paint: new PathPaint(), body: DrawBody.fromImage(image) })),
      Item.groupOpen(Matrix.identity()),
      Item.groupClose(),
      Item.statePush(),
      Item.statePop(),
      Item.clipReset(),
      Item.clipFromPath(),
    ]);

    assert.equal(
      drawing.items.map((item) => item.kind).join(","),
      [
        "define_clip",
        "define_raster_pattern",
        "define_hatch_pattern",
        "clip_rectangle",
        "draw",
        "draw",
        "draw",
        "group_open",
        "group_close",
        "state_push",
        "state_pop",
        "clip_reset",
        "clip_from_path",
      ].join(","),
    );
    const firstDraw = drawing.items[4].draw;
    assert.equal(firstDraw.paint.fill?.color.equals(red), true);
    assert.equal(firstDraw.paint.stroke?.cap, "round");
    assert.equal(firstDraw.paint.clip, 1);
    assert.equal(firstDraw.body.kind, "path");
    assert.equal(firstDraw.body.path.program?.kind, "polygon");
    assert.equal(firstDraw.body.path.geometry.segments.length, 4);

    const textDraw = drawing.items[5].draw;
    assert.equal(textDraw.body.kind, "text");
    assert.equal(textDraw.body.text.content, "Hello");
    assert.equal(textDraw.body.text.anchor, "middle");
    assert.equal(textDraw.body.text.baseline, "raised");
    assert.equal(textDraw.body.text.face, "Helvetica");
    assert.ok(textDraw.body.text.color.equals(red));

    const imageDraw = drawing.items[6].draw;
    assert.equal(imageDraw.body.kind, "image");
    assert.equal(imageDraw.body.image.kind, "calibrated");
    assert.equal(imageDraw.body.image.width, 30);
    assert.equal(imageDraw.body.image.raster.format, "png");
  });
});
