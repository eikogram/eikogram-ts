# eikogram

TypeScript bindings for [eikogram](https://github.com/eikogram/eikogram-rs) —
the **Eikogram Drawing Model (EKM)**, the format-neutral vector drawing
super-model: one internal model for *drawing* semantics, of which file
formats are encodings — via [wasm-bindgen](https://github.com/rustwasm/wasm-bindgen).

The model lives in the published `eikogram` crate (crate version 0.1.7,
`gradients` feature enabled); this repository owns the TypeScript surface and
the npm packaging. It mirrors the
[`@eikomatrix/qr`](https://github.com/eikomatrix/eikomatrix-qr-ts) layout: a
vendored wasm build (`vendor/eikogram-wasm/`), a TypeScript wrapper
(`src/index.ts`), `node:test` tests, and npm packaging. The sibling bindings
([`eikogram-py`](https://github.com/eikogram/eikogram-py) and the format
bindings) expose the same vocabulary.

## Install

    npm install eikogram

## Usage

### Colour, fill, stroke and paint

```ts
import { Color, Fill, Stroke, Width, PathPaint } from "eikogram";

const red = new Color(255, 0, 0);
const fill = Fill.solid(red); // fill.kind === "solid"
const stroke = Stroke.solid(red, Width.scaled(2), {
  dash: [4, 2],
  cap: "round",
  join: "miter",
  miterLimit: 10,
});
const paint = new PathPaint({ fill, stroke });

paint.fill?.color.equals(red); // true
paint.stroke?.width.equals(Width.scaled(2)); // true
paint.stroke?.join; // "miter"
paint.stroke?.miterLimit; // 10
```

### Gradients

```ts
import { Color, Fill, Gradient, GradientPoint, GradientStop } from "eikogram";

const gradient = Gradient.linear(
  new GradientPoint(0, 0),
  new GradientPoint(1, 0),
  [
    GradientStop.opaque(0, new Color(255, 0, 0)),
    new GradientStop(1, new Color(0, 0, 255), 0.5),
  ],
);
gradient.kind; // "linear"
gradient.units; // "object_bounding_box"
gradient.spread; // "pad"
gradient.end.equals(new GradientPoint(1, 0)); // true
gradient.stops.map((stop) => stop.alpha); // [1, 0.5]

const gradientFill = Fill.fromGradient(gradient);
gradientFill.kind; // "gradient"
gradientFill.gradient.equals(gradient); // true
gradientFill.withOpacity(0.5).opacity; // 0.5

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
radial.kind; // "radial"
radial.focal?.equals(new GradientPoint(0.25, 0.25)); // true
radial.units; // "user_space_on_use"
```

### Shapes, paths and geometry

```ts
import { Matrix, PathDraw, PathGeometry, PathProgram, Segment, ShapeDraw } from "eikogram";

const rect = ShapeDraw.rect(10, 20, 100, 50);
rect.kind; // "rect"
[rect.x, rect.y, rect.width, rect.height]; // [10, 20, 100, 50]

const ellipse = ShapeDraw.ellipse(5, 5, 4, 3);
[ellipse.cx, ellipse.cy, ellipse.rx, ellipse.ry]; // [5, 5, 4, 3]

const geometry = new PathGeometry("tuple", [
  Segment.moveTo(0, 0),
  Segment.cubicTo(10, 0, 20, 10, 20, 20),
  Segment.close(),
]);
geometry.join; // "tuple"
geometry.segments.map((segment) => segment.kind); // ["move_to", "cubic_to", "close"]
geometry.push(Segment.lineTo(0, 10));
geometry.segments.length; // 4

const path = new PathDraw(geometry, PathProgram.polygon());
path.program?.kind; // "polygon"
path.geometry.equals(geometry); // true

const matrix = Matrix.identity();
matrix.equals(new Matrix(1, 0, 0, 1, 0, 0)); // true
```

### Building a drawing

```ts
import {
  Arrangement, Canvas, Color, Draw, DrawBody, Drawing, Fill, Item, Matrix,
  PathPaint, Preamble, ShapeDraw,
} from "eikogram";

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

drawing.canvas.width; // 100
drawing.canvas.preamble.equals(new Preamble(10, 5)); // true
drawing.length; // 3
drawing.items.map((item) => item.kind); // ["draw", "group_open", "group_close"]
drawing.items[0].draw.body.shape.width; // 80
drawing.items[0].draw.paint.fill?.color.equals(red); // true
drawing.items[0].draw.arrangement.kind; // "deferred_path"

// Drawings are mutable: append display-list items in place.
drawing.push(Item.statePush());
drawing.extend([Item.statePop(), Item.clipReset()]);
drawing.length; // 6
```

### Text, images, clips and patterns

```ts
import {
  BareRect, Canvas, ClipDef, ClipShape, Color, DevicePoint, DeviceRect, Draw,
  DrawBody, Drawing, Fill, HatchPatternDef, ImageDraw, Item, PathGeometry,
  PathPaint, Raster, RasterPatternDef, TextDraw,
} from "eikogram";

const text = new TextDraw(10, 50, 12, "Hello", {
  face: "Helvetica",
  color: Color.black(),
  anchor: "middle",
  baseline: "raised",
});
text.content; // "Hello"
text.anchor; // "middle"
text.color.equals(Color.black()); // true

const raster = Raster.png(new Uint8Array([0x89, 0x50, 0x4e, 0x47]));
raster.format; // "png"
const image = ImageDraw.calibrated(raster, 30, 20, 5, 5);
image.kind; // "calibrated"
[image.x, image.y, image.width, image.height]; // [5, 5, 30, 20]

const clip = new ClipDef(1, ClipShape.bounds(new PathGeometry()));
const draw = new Draw({
  paint: new PathPaint({ fill: Fill.solid(Color.black()), clip: 1 }),
  body: DrawBody.fromText(text),
});
const items = [
  Item.defineClip(clip),
  Item.defineRasterPattern(new RasterPatternDef(1, raster, 8, 8)),
  Item.defineHatchPattern(
    new HatchPatternDef("hatch", "cross", Color.black(), Color.white()),
  ),
  Item.clipRectangle(new DeviceRect(0, 0, 100, 50)),
  Item.fromDraw(draw),
  Item.clipFromPath(),
];
const secondary = new Drawing(new Canvas(100, 50), items);
secondary.items.map((item) => item.kind);
// ["define_clip", "define_raster_pattern", "define_hatch_pattern",
//  "clip_rectangle", "draw", "clip_from_path"]
secondary.items[4].draw.body.text.content; // "Hello"
```

### Loss reports

```ts
import { LossError, LossReport, EikogramError } from "eikogram";

const report = LossReport.faithful();
report.isFaithful; // true
report.length; // 0
report.toString(); // "faithful projection"

report.push("unsupported-element", "filter dropped");
report.merge(LossReport.loss("clip", "clip approximated"));
report.isFaithful; // false
report.entries.map((entry) => entry.code); // ["unsupported-element", "clip"]
report.toString(); // "unsupported-element: filter dropped; clip: clip approximated"

try {
  report.raiseForLoss();
} catch (error) {
  error instanceof LossError; // true
  error instanceof EikogramError; // true
  error.loss === report; // true
}
```

### Errors

Every invalid argument raises `EikogramError` (and reading a variant field
the current kind does not carry raises `EikogramError` too):

```ts
import { Color, EikogramError, Stroke, Width } from "eikogram";

try {
  Stroke.solid(Color.black(), Width.scaled(1), { join: "miter" });
} catch (error) {
  error instanceof EikogramError; // true
  error.message; // "join='miter' requires a miter_limit"
}
```

## API

The Rust model's structs are TypeScript classes with constructors (or
variant factories), read-only properties, value equality (`equals`), a
`clone()`, and a stable `toString()`. Data-carrying enums are classes with
one factory method per variant and a snake-case `kind` discriminator;
reading a field the current variant does not carry throws `EikogramError`.

### Module

| Member | Description |
|---|---|
| `VERSION` | The package version (`"0.1.0"`), from `Cargo.toml` |
| `EikogramError` | Base class for eikogram errors (subclass of `Error`) |
| `LossError` | A lossy projection (subclass of `EikogramError`); `.loss` holds the `LossReport` |

### Drawing

| Member | Description |
|---|---|
| `new Drawing(canvas, items?)` | Canvas plus ordered display list; `.canvas`, `.items` (fresh array), `.length`, `.push(item)`, `.extend(items)`, iterable |
| `new Canvas(width, height, options?)` | Canvas dimensions in output units; options: `preamble` (default `Preamble(0, 0)`), `degenerateYRepair`, `aliasNamespace`, `scale` (default `1`) |
| `new Preamble(tx?, ty?)` | The preamble translate applied to all content (defaults `0, 0`) |
| `Item` | Factory methods below; `.kind`, and `.transform` / `.clip` / `.rasterPattern` / `.hatchPattern` / `.rect` / `.draw` |
| `new Draw(options?)` | A drawn run; options: `paint`, `arrangement`, `body`, `origin`, `scale`, `clipBracket`, `clipJoin`, `worldTransform`, `provenance`, `devicePaint`; defaults equal `Draw::default()` (empty paint, `region_fill_first`, zero-size `rect` shape) |
| `DrawBody` | `.fromShape(shape)`, `.fromPath(path)`, `.fromText(text)`, `.fromImage(image)`, `.fromBareRect(rect)`; `.kind`, `.shape`, `.path`, `.text`, `.image`, `.bareRect` |
| `ShapeDraw` | `.rect(x, y, width, height)`, `.roundedRect(x, y, width, height, rx, ry)`, `.ellipse(cx, cy, rx, ry)`; `.kind`, and `.x`/`.y`/`.width`/`.height`/`.rx`/`.ry`/`.cx`/`.cy` |
| `new PathDraw(geometry, program?)` | Path geometry plus the optional resolved `.program` |
| `new PathGeometry(join?, segments?)` | `.join` (`"tuple"` / `"sequence"`, default `"tuple"`), `.segments`, `.push(segment)` |
| `Segment` | `.moveTo(x, y)`, `.lineTo(x, y)`, `.cubicTo(x1, y1, x2, y2, x, y)`, `.arcTo(rx, ry, rotation, large, sweep, x, y)`, `.close()`; `.kind`, and `.x`/`.y`/`.x1`/`.y1`/`.x2`/`.y2`/`.rx`/`.ry`/`.rotation`/`.large`/`.sweep` |
| `PathProgram` | `.polygon()`, `.polyline()`, `.curvesPerContour()`, `.lineFromCurrent()`, `.curveFromCurrent()`, `.multiContour(closed)`, `.figure(paint, { pending?, closedRegions? })`, `.segments()`, `.blit(extent)`, `.polyBezier(prefix?)`, `.circular(arcForm)`; `.kind`, and `.closed`/`.paint`/`.pending`/`.closedRegions`/`.extent`/`.prefix`/`.arcForm` |
| `new ArcForm(kind, clockwise, prefix, finish, arcBox, start, end)` | Native circular arc (`kind`: `"arc"`, `"chord"` or `"pie"`) |
| `ImageDraw` | `.calibrated(raster, width, height, x, y)`, `.placed(raster, x, y, width, height)`, `.bodyBounds(raster, x, y, width, height)`, `.device(raster, bounds, destination, extent)`; `.kind`, `.raster`, and `.x`/`.y`/`.width`/`.height`/`.bounds`/`.destination`/`.extent` |
| `new ClipDef(id, shape)` | `.id`, `.shape`, and the flattened `.kind` (`"bounds"` / `"path"`) and `.geometry` |
| `ClipShape` | `.bounds(geometry)`, `.path(geometry)`; `.kind`, `.geometry` |
| `new RasterPatternDef(id, raster, width, height)` | `.id`, `.raster`, `.width`, `.height` |
| `new HatchPatternDef(id, style, foreground, background?)` | `.id`, `.style` (`"horizontal"`, `"vertical"`, `"forward_diagonal"`, `"back_diagonal"`, `"cross"`, `"diagonal_cross"`), `.foreground`, `.background` |
| `new BareRect(x, y, width, height, fill)` | Provenance rectangle: attribute values in carried textual form |
| `Provenance` | `.rectText(rect)`, `.strokeColor(color)`, `.jpeg()`; `.kind`, and `.rect`/`.color` |
| `new DevicePoint(x, y)`, `new DeviceRect(left, top, right, bottom)` | Device-space point and rectangle |
| `new Matrix(m11, m12, m21, m22, dx, dy)` | 2D affine matrix; `.identity()` |

`Item` factories: `Item.groupOpen(transform)`, `Item.groupClose()`,
`Item.statePush()`, `Item.statePop()`, `Item.defineClip(clip)`,
`Item.defineRasterPattern(pattern)`, `Item.defineHatchPattern(pattern)`,
`Item.clipRectangle(rect)`, `Item.clipReset()`, `Item.clipFromPath()`,
`Item.fromDraw(draw)` (the Rust `Item::Draw`).

### Paint

| Member | Description |
|---|---|
| `new Color(red, green, blue)` | Opaque sRGB colour (channels 0-255); `.black()`, `.white()`, `.red`, `.green`, `.blue` |
| `new Fill(style, opacity?)` | `.none()`, `.solid(color)`, `.fromGradient(gradient)` (the Rust `Fill::gradient`), `.withOpacity(opacity)`; `.style` (`FillStyle`), `.kind`, `.color`, `.id`, `.gradient`, `.opacity` |
| `FillStyle` | `.none()`, `.solid(color)`, `.patternRef(id)`, `.hatchRef(id)`, `.fromGradient(gradient)` (the Rust `FillStyle::Gradient`); `.kind` (`"none"`, `"solid"`, `"pattern"`, `"hatch"`, `"gradient"`), `.color`, `.id`, `.gradient` |
| `Stroke` | `.solid(color, width, options?)` with options `dash`, `cap`, `join`, `miterLimit`, `opacity`; `.noneWithZeroWidth()`, `.fromFill(color)`; `.kind` (`"solid"`, `"none_with_zero_width"`, `"from_fill"`), `.color`, `.width`, `.dash`, `.cap`, `.join`, `.miterLimit`, `.opacity` |
| `Width` | `.onePixel()`, `.oneLegacy()`, `.scaled(value)`, `.count(value)`, `.zero()`; `.kind`, `.value` |
| `new PathPaint(options?)` | The paint of a drawn shape; options: `fill`, `stroke`, `clip`, `strokeFromFill`, `opacity`; defaults equal `PathPaint::default()` |
| `Arrangement` | `.regionStrokeFirst()`, `.regionFillFirst()`, `.contourOpen(leadingFillSpace?)`, `.deferredPath()`, `.formClosed()`, `.attrMap()`, `.solidRectFill()`, `.bareShape()`; `.kind`, `.leadingFillSpace` |
| `Gradient` | `.linear(start, end, stops, options?)`, `.radial(center, radius, stops, options?)`; options: `units` (default `"object_bounding_box"`), `spread` (default `"pad"`), `transform`; radial also `focal`, `focalRadius`; `.kind`, `.start`, `.end`, `.center`, `.radius`, `.focal`, `.focalRadius`, `.units`, `.spread`, `.transform`, `.stops` |
| `new GradientPoint(x, y)` | A gradient coordinate-space point |
| `new GradientStop(offset, color, alpha?)` | A colour stop (default alpha `1.0`); `.opaque(offset, color)`; `.offset`, `.color`, `.alpha` |
| `new DevicePen(style, width, color)` | Resolved device pen |
| `DeviceBrush` | `.solid(style, color)`, `.pattern(id)`; `.kind`, `.style`, `.color`, `.id` |
| `new DevicePaint(options?)` | Resolved device paint; options `pen`, `brush`, `miterLimit` |

### Text

| Member | Description |
|---|---|
| `new TextDraw(x, y, fontHeight, content, options?)` | A text run; options: `face`, `color` (default black), `rotation`, `italic`, `underline`, `strikeout`, `weight`, `anchor` (`"start"`/`"middle"`/`"end"`), `baseline` (`"at_y"`/`"raised"`), `native`, `fontContinuation`, `deviceRun` |
| `new TextNative(escapement, height?, y?)` | Recovered native font facts of a rotated run |
| `new TextRun(bounds, reference, font, align)` | Resolved device facts (`.bounds`, `.reference`, `.font` bytes, `.align`) |

### Raster and loss reports

| Member | Description |
|---|---|
| `new Raster(format, payload, zeroPadded?)` | Embedded image payload; `.png(payload)`, `.jpeg(payload, zeroPadded?)`; `.format`, `.zeroPadded`, `.payload` |
| `new LossEntry(code, detail)` | One recorded loss; `.code`, `.detail`, `toString()` is `"code: detail"` |
| `new LossReport(entries?)` | The projection report: `.faithful()`, `.loss(code, detail)`, `.entries`, `.isFaithful`, `.length`, `.push(code, detail)`, `.merge(other)`, `.raiseForLoss()`, iterable, `toString()` |

`LossReport.raiseForLoss()` throws `LossError` (carrying the report in
`.loss`) when the report is not faithful and returns `undefined` when it is
— the "faithful or loud" projection contract.

### Value semantics

All value classes compare by value (`equals(other)` is `true` only for an
instance of the same class with equal contents) and have a deterministic
`toString()`. Every class has `clone()`, which returns a fresh, independent
copy. `Drawing`, `PathGeometry` and `LossReport` are mutable (mirroring the
Rust `Vec`/push/merge operations); the other classes are immutable (their
properties are read-only). Constructing a value from another value (or
passing it to an option) never consumes or invalidates the argument.

The Rust model's unit-only enums surface as snake-case `kind` strings:
`coord_join` (`"tuple"`, `"sequence"`), hatch style, line cap, line join,
text anchor, baseline mode, figure paint, arc kind, gradient units, gradient
spread and raster format. The Rust `Dash` newtype is a plain `number[]`.

Data-carrying enums whose payload is flattened into their owner class
(matching the Python binding) are:

* `ShapeKind` → `ShapeDraw` (`kind` + geometry fields)
* `ImageArrangement` → `ImageDraw` (`kind` + placement fields)
* `ArcKind` → `ArcForm.kind`
* `FigurePaint` → `PathProgram.paint`
* `RasterFormat` → `Raster.format` / `Raster.zeroPadded`
* `GradientKind` → `Gradient` (`kind` + geometry fields)

`FillStyle`, `ClipShape`, `Gradient`, `PathProgram`, `Provenance`,
`DrawBody`, `Item`, `Segment`, `Stroke`, `Width`, `Arrangement`,
`DeviceBrush` and `Fill` are exposed as their own classes.

## Coverage and limitations

Wrapped — the complete `eikogram` 0.1.7 Drawing Model vocabulary with the
`gradients` feature enabled:

* `Drawing`, `Canvas`, `Preamble`, `Item` (all eleven variants), `Draw`,
  `DrawBody` (all five variants), `ShapeDraw`, `PathDraw`, `PathGeometry`,
  `Segment`, `PathProgram` (all eleven variants), `ArcForm`, `ImageDraw`
  (all four placement families), `ClipDef`, `ClipShape`, `Raster`,
  `RasterPatternDef`, `HatchPatternDef`, `BareRect`, `Provenance`,
  `DevicePoint`, `DeviceRect`, `Matrix`;
* `Color`, `Fill`, `FillStyle`, `Stroke`, `Width`, `PathPaint`, `Arrangement`,
  `Gradient`, `GradientPoint`, `GradientStop`, `DevicePen`, `DeviceBrush`,
  `DevicePaint`;
* `TextDraw`, `TextNative`, `TextRun`;
* `LossEntry`, `LossReport`, `LossError`, `EikogramError`.

Not wrapped (deliberately):

* The optional `raster` feature lane (`rasterize`, `RasterOptions`, the
  `eikopixel` projection), the `tracing` feature lane (`trace`,
  `TracingOptions`, `FromSurface`) and the `diagnostics` feature (the
  diagnostics-v1 `Report` model): they pull in codec (PNG/JPEG, font
  shaping) or Serde dependencies, so this binding enables only the
  zero-dependency `gradients` feature.
* The Rust projection traits `ToDrawing` / `FromDrawing`: traits have no
  JavaScript counterpart, and the format models that implement them live in
  their own bindings. This package is the pure data model — it does not
  parse, serialize, render or trace.

Practical notes:

* `new PathGeometry()` defaults `join` to `"tuple"`; the Rust
  `PathGeometry::new(join)` requires it.
* `new TextDraw(x, y, fontHeight, content, options?)` takes the content as
  its fourth positional argument; the optional font facts are an options
  object.
* Constructors that mirror a Rust `Default` (`new Draw()`,
  `new PathPaint()`, `new DevicePaint()`) take the Rust default values.
* Integer-valued model fields (`DevicePoint`/`DeviceRect` coordinates,
  `Canvas.scale`, `Draw.scale`, `RasterPatternDef` width/height,
  `Width.count`, `TextDraw.weight`, `TextNative.escapement`, ids, styles)
  are JavaScript `number`s and must be exact integers in the model's range;
  non-integers throw `EikogramError`. `ImageDraw.bodyBounds` widens its
  integer fields to `number` (as in the Python binding).
* `Raster(format, payload, zeroPadded?)`: `format` is `"png"` or `"jpeg"`;
  `zeroPadded: true` with `"png"` throws `EikogramError`.
* `Stroke.solid(color, width, { join: "miter", miterLimit })`: a miter join
  requires `miterLimit`, and `miterLimit` only applies to a miter join.
* The wasm module is loaded lazily on first use, so importing `eikogram`
  costs nothing. Its memory is reclaimed by the JavaScript garbage collector
  (no manual `free()` is exposed).
* TypeScript types are generated from `src/index.ts` (`dist/index.d.ts`),
  including literal union types for the kind strings.

## Development

    npm install
    npm test          # build + run the node:test suite against vendor/eikogram-wasm/
    npm run typecheck # tsc --noEmit on src and test
    npm run build-wasm

Layout:

* `src/lib.rs` (with `geometry.rs`, `paint.rs`, `drawing.rs`, `text.rs`,
  `raster.rs`, `projection.rs`) — wasm-bindgen crate (`eikogram-wasm`,
  `cdylib` + `rlib`) exposing the eikogram model as the raw wasm surface.
* `src/index.ts` — the TypeScript wrapper (the public classes, `VERSION`,
  `EikogramError`, `LossError`) that loads `vendor/eikogram-wasm/eikogram_wasm.cjs`
  lazily.
* `vendor/eikogram-wasm/` — the committed wasm build (`eikogram_wasm.cjs`,
  `eikogram_wasm_bg.wasm`, declarations, `BUILT_FROM`, `LICENSE`).
* `test/` — `node:test` suites: geometry, paint, drawing, text, projection,
  package metadata.

`eikogram` is a crates.io dependency in `Cargo.toml`
(`eikogram = { version = "0.1.7", features = ["gradients"] }`) and
`wasm-bindgen` is pinned to `0.2.132`.
`vendor/eikogram-wasm/BUILT_FROM` records the crate version the committed
wasm was built from; `npm run build-wasm` rebuilds it (needs the
`wasm32-unknown-unknown` target and a matching `wasm-bindgen` CLI — the
script uses the wasm-pack cache paths when present, or `WASM_BINDGEN` /
`PATH`, plus an optional cached `wasm-opt`):

    npm run build-wasm

Bump the `eikogram` version in `Cargo.toml` together with the rebuild.

## License

BSD-2-Clause — see [LICENSE](LICENSE).
