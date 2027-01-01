/* tslint:disable */
/* eslint-disable */

/**
 * A native circular arc form, resolved in device units.
 */
export class ArcForm {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this arc form.
     */
    clone(): ArcForm;
    /**
     * Whether `other` is an `ArcForm` with equal values.
     */
    equals(other: ArcForm): boolean;
    /**
     * A native circular arc form: the arc `kind` (`"arc"`, `"chord"` or
     * `"pie"`), the sweep `clockwise` flag, the entry and exit moves
     * (`prefix`, `finish`), the device-space `arcBox`, and the endpoint
     * radials (`start`, `end`).
     */
    constructor(kind: string, clockwise: boolean, prefix: DevicePoint, finish: DevicePoint, arc_box: DeviceRect, start: DevicePoint, end: DevicePoint);
    toString(): string;
    readonly arcBox: DeviceRect;
    /**
     * Whether the sweep runs clockwise.
     */
    readonly clockwise: boolean;
    readonly end: DevicePoint;
    readonly finish: DevicePoint;
    /**
     * The arc family: `"arc"`, `"chord"` or `"pie"`.
     */
    readonly kind: string;
    readonly prefix: DevicePoint;
    readonly start: DevicePoint;
}

/**
 * How a drawn shape's paint attaches to its geometry: one value per
 * authoring family.
 */
export class Arrangement {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * `Arrangement.attrMap()` — the attribute-map family.
     */
    static attrMap(): Arrangement;
    /**
     * `Arrangement.bareShape()` — the bare shape emission.
     */
    static bareShape(): Arrangement;
    /**
     * A fresh copy of this arrangement.
     */
    clone(): Arrangement;
    /**
     * `Arrangement.contourOpen(leadingFillSpace)` — an open contour painted
     * stroke-only, with an explicit unfilled fallback.
     */
    static contourOpen(leading_fill_space: boolean): Arrangement;
    /**
     * `Arrangement.deferredPath()` — a deferred path painted at its closing
     * action.
     */
    static deferredPath(): Arrangement;
    /**
     * Whether `other` is an `Arrangement` of the same family (and flags).
     */
    equals(other: Arrangement): boolean;
    /**
     * `Arrangement.formClosed()` — a closed form painted stroke-then-fill
     * with the wide tag close.
     */
    static formClosed(): Arrangement;
    /**
     * `Arrangement.regionFillFirst()` — a closed region painted fill-first.
     */
    static regionFillFirst(): Arrangement;
    /**
     * `Arrangement.regionStrokeFirst()` — a closed region painted
     * stroke-first.
     */
    static regionStrokeFirst(): Arrangement;
    /**
     * `Arrangement.solidRectFill()` — a solid-filled rectangle expressed as
     * a path.
     */
    static solidRectFill(): Arrangement;
    toString(): string;
    /**
     * The authoring family kind.
     */
    readonly kind: string;
    /**
     * The `leadingFillSpace` flag of a `contour_open` arrangement.
     */
    readonly leadingFillSpace: boolean;
}

/**
 * The provenance rectangle: attribute values in carried textual form.
 */
export class BareRect {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this rectangle.
     */
    clone(): BareRect;
    /**
     * Whether `other` is a `BareRect` with equal values.
     */
    equals(other: BareRect): boolean;
    /**
     * A provenance rectangle: the `x`, `y`, `width` and `height` attribute
     * values in their carried textual form, plus the `fill` colour in its
     * reference hex form.
     */
    constructor(x: string, y: string, width: string, height: string, fill: string);
    toString(): string;
    readonly fill: string;
    readonly height: string;
    readonly width: string;
    readonly x: string;
    readonly y: string;
}

/**
 * The drawing canvas: output dimensions (y-down document pixels) and the
 * preamble anchor applied to all content.
 */
export class Canvas {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this canvas.
     */
    clone(): Canvas;
    /**
     * Whether `other` is a `Canvas` with equal values.
     */
    equals(other: Canvas): boolean;
    /**
     * The drawing canvas: output `width` and `height`, the preamble anchor,
     * the repair and namespace flags, and the integer
     * device-units-per-canvas-unit `scale`.
     */
    constructor(width: number, height: number, preamble: Preamble, degenerate_y_repair: boolean, alias_namespace: boolean, scale: number);
    toString(): string;
    /**
     * Whether the canvas namespace is also declared under its alias.
     */
    readonly aliasNamespace: boolean;
    /**
     * Whether the canvas's y-range was sign-degenerate and repaired.
     */
    readonly degenerateYRepair: boolean;
    /**
     * The canvas height in output units.
     */
    readonly height: number;
    /**
     * The preamble anchor applied to all content.
     */
    readonly preamble: Preamble;
    /**
     * The integer device-units-per-canvas-unit mapping (1 maps coordinates
     * directly).
     */
    readonly scale: number;
    /**
     * The canvas width in output units.
     */
    readonly width: number;
}

/**
 * A clip definition: an id plus the clip shape.
 */
export class ClipDef {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this clip definition.
     */
    clone(): ClipDef;
    /**
     * Whether `other` is a `ClipDef` with equal values.
     */
    equals(other: ClipDef): boolean;
    /**
     * A clip definition: the clip definition `id` and its `shape`.
     */
    constructor(id: number, shape: ClipShape);
    toString(): string;
    /**
     * The clip's path geometry.
     */
    readonly geometry: PathGeometry;
    readonly id: number;
    /**
     * The clip shape kind: `"bounds"` or `"path"`.
     */
    readonly kind: string;
    /**
     * The clip shape.
     */
    readonly shape: ClipShape;
}

/**
 * The clip shape: bounds (emitted as the four-corner contour) or carried
 * path geometry.
 *
 * `kind` is `"bounds"` or `"path"`; `geometry` is the carried path
 * geometry in both cases.
 */
export class ClipShape {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * `ClipShape.bounds(geometry)` — a clip shape from its bounds geometry.
     */
    static bounds(geometry: PathGeometry): ClipShape;
    /**
     * A fresh copy of this clip shape.
     */
    clone(): ClipShape;
    /**
     * Whether `other` is a `ClipShape` with equal values.
     */
    equals(other: ClipShape): boolean;
    /**
     * `ClipShape.path(geometry)` — a clip shape from carried path geometry.
     */
    static path(geometry: PathGeometry): ClipShape;
    toString(): string;
    /**
     * The clip's path geometry.
     */
    readonly geometry: PathGeometry;
    /**
     * The clip shape kind: `"bounds"` or `"path"`.
     */
    readonly kind: string;
}

/**
 * An opaque sRGB colour carried channel-wise. Alpha is carried by the
 * paint (the fill's, stroke's, or gradient stop's opacity), never by the
 * colour.
 */
export class Color {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * `Color.black()` — `(0, 0, 0)`.
     */
    static black(): Color;
    /**
     * A fresh copy of this colour.
     */
    clone(): Color;
    /**
     * Whether `other` is a `Color` with equal channels.
     */
    equals(other: Color): boolean;
    /**
     * Build a colour from its `red`, `green` and `blue` channels (0-255).
     */
    constructor(red: number, green: number, blue: number);
    toString(): string;
    /**
     * `Color.white()` — `(255, 255, 255)`.
     */
    static white(): Color;
    /**
     * The blue channel (0-255).
     */
    readonly blue: number;
    /**
     * The green channel (0-255).
     */
    readonly green: number;
    /**
     * The red channel (0-255).
     */
    readonly red: number;
}

/**
 * The resolved device brush: a solid colour or a raster pattern reference.
 */
export class DeviceBrush {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this brush.
     */
    clone(): DeviceBrush;
    /**
     * Whether `other` is a `DeviceBrush` with equal values.
     */
    equals(other: DeviceBrush): boolean;
    /**
     * `DeviceBrush.pattern(id)` — a reference to the raster pattern
     * definition `id`.
     */
    static pattern(id: string): DeviceBrush;
    /**
     * `DeviceBrush.solid(style, color)` — a solid (or null) colour brush.
     */
    static solid(style: number, color: Color): DeviceBrush;
    toString(): string;
    /**
     * The colour of a `solid` brush.
     */
    readonly color: Color;
    /**
     * The pattern definition `id` of a `pattern` brush.
     */
    readonly id: string;
    /**
     * `"solid"` or `"pattern"`.
     */
    readonly kind: string;
    /**
     * The style bits of a `solid` brush.
     */
    readonly style: number;
}

/**
 * The resolved device paint a drawn run selects.
 */
export class DevicePaint {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this paint.
     */
    clone(): DevicePaint;
    /**
     * Whether `other` is a `DevicePaint` with equal values.
     */
    equals(other: DevicePaint): boolean;
    /**
     * Device paint from its pen, brush and miter limit (all optional).
     */
    constructor(pen?: DevicePen | null, brush?: DeviceBrush | null, miter_limit?: number | null);
    toString(): string;
    /**
     * The resolved brush, if any.
     */
    readonly brush: DeviceBrush | undefined;
    /**
     * The miter limit the run sets, if any.
     */
    readonly miterLimit: number | undefined;
    /**
     * The resolved pen, if any.
     */
    readonly pen: DevicePen | undefined;
}

/**
 * The resolved device pen: style bits, width and colour.
 */
export class DevicePen {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this pen.
     */
    clone(): DevicePen;
    /**
     * Whether `other` is a `DevicePen` with equal values.
     */
    equals(other: DevicePen): boolean;
    /**
     * A device pen from its style bits, width and colour.
     */
    constructor(style: number, width: DevicePoint, color: Color);
    toString(): string;
    /**
     * The pen colour.
     */
    readonly color: Color;
    /**
     * The pen style bits.
     */
    readonly style: number;
    /**
     * The pen width in device units.
     */
    readonly width: DevicePoint;
}

/**
 * A device-space point (resolved record coordinates).
 */
export class DevicePoint {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this point.
     */
    clone(): DevicePoint;
    /**
     * Whether `other` is a `DevicePoint` with equal coordinates.
     */
    equals(other: DevicePoint): boolean;
    /**
     * A device-space point from its integer coordinates.
     */
    constructor(x: number, y: number);
    toString(): string;
    readonly x: number;
    readonly y: number;
}

/**
 * A device-space rectangle (resolved record coordinates).
 */
export class DeviceRect {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this rectangle.
     */
    clone(): DeviceRect;
    /**
     * Whether `other` is a `DeviceRect` with equal edges.
     */
    equals(other: DeviceRect): boolean;
    /**
     * A device-space rectangle from its integer edges.
     */
    constructor(left: number, top: number, right: number, bottom: number);
    toString(): string;
    readonly bottom: number;
    readonly left: number;
    readonly right: number;
    readonly top: number;
}

/**
 * A drawn run: geometry, paint and the authoring arrangement, plus the
 * run's resolved lowering facts (origin, scale override, clip bracket,
 * clip join, world transform, provenance, and device paint).
 *
 * The constructor defaults are the Rust `Draw::default()`: an empty paint,
 * the `region_fill_first` arrangement, a zero-size rectangle shape, and
 * every optional fact absent.
 */
export class Draw {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this drawn run.
     */
    clone(): Draw;
    /**
     * Whether `other` is a `Draw` with equal values.
     */
    equals(other: Draw): boolean;
    /**
     * A drawn run from its paint, arrangement, body, and optional lowering
     * facts.
     */
    constructor(paint: PathPaint | null | undefined, arrangement: Arrangement | null | undefined, body: DrawBody | null | undefined, origin: DevicePoint | null | undefined, scale: number | null | undefined, clip_bracket: DeviceRect | null | undefined, clip_join: boolean, world_transform?: Matrix | null, provenance?: Provenance | null, device_paint?: DevicePaint | null);
    toString(): string;
    /**
     * How the paint attaches to the geometry.
     */
    readonly arrangement: Arrangement;
    /**
     * The drawn geometry.
     */
    readonly body: DrawBody;
    /**
     * The rectangular clip bracket wrapped around this run alone, if any.
     */
    readonly clipBracket: DeviceRect | undefined;
    /**
     * Whether the run joins the previous run's clip bracket.
     */
    readonly clipJoin: boolean;
    /**
     * The run's resolved device paint, if any.
     */
    readonly devicePaint: DevicePaint | undefined;
    /**
     * The device-space local origin the run's coordinates are relative to.
     */
    readonly origin: DevicePoint | undefined;
    /**
     * The run's paint: fill, stroke and clip reference.
     */
    readonly paint: PathPaint;
    /**
     * The run's carried provenance payload, if any.
     */
    readonly provenance: Provenance | undefined;
    /**
     * The run's device-unit scale override, if any.
     */
    readonly scale: number | undefined;
    /**
     * The world transform the run applies to its own geometry, if any.
     */
    readonly worldTransform: Matrix | undefined;
}

/**
 * The drawn geometry of a run: `"shape"`, `"path"`, `"text"`, `"image"` or
 * `"bare_rect"`.
 *
 * The payload fields are attributes of the matching kind; reading a field
 * the kind does not carry throws an error.
 */
export class DrawBody {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this body.
     */
    clone(): DrawBody;
    /**
     * Whether `other` is a `DrawBody` with equal values.
     */
    equals(other: DrawBody): boolean;
    /**
     * `DrawBody.fromBareRect(rect)` — a provenance bare-rectangle body.
     */
    static fromBareRect(rect: BareRect): DrawBody;
    /**
     * `DrawBody.fromImage(image)` — a placed embedded image body.
     */
    static fromImage(image: ImageDraw): DrawBody;
    /**
     * `DrawBody.fromPath(path)` — a drawn path body.
     */
    static fromPath(path: PathDraw): DrawBody;
    /**
     * `DrawBody.fromShape(shape)` — a drawn shape body.
     */
    static fromShape(shape: ShapeDraw): DrawBody;
    /**
     * `DrawBody.fromText(text)` — a drawn text body.
     */
    static fromText(text: TextDraw): DrawBody;
    toString(): string;
    /**
     * The provenance `bareRect` of a `bare_rect` body.
     */
    readonly bareRect: BareRect;
    /**
     * The `image` draw of an `image` body.
     */
    readonly image: ImageDraw;
    /**
     * The body kind.
     */
    readonly kind: string;
    /**
     * The `path` of a `path` body.
     */
    readonly path: PathDraw;
    /**
     * The `shape` of a `shape` body.
     */
    readonly shape: ShapeDraw;
    /**
     * The `text` run of a `text` body.
     */
    readonly text: TextDraw;
}

/**
 * The drawing: canvas plus ordered display list.
 *
 * Mutable: `push(item)` and `extend(items)` append display-list items (the
 * Rust `Drawing::items` vector). `items` returns fresh copies of the
 * current items.
 */
export class Drawing {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this drawing.
     */
    clone(): Drawing;
    /**
     * Whether `other` is a `Drawing` with equal canvas and items.
     */
    equals(other: Drawing): boolean;
    /**
     * Append several display-list items.
     */
    extend(items: Item[]): void;
    /**
     * The number of display-list items.
     */
    len(): number;
    /**
     * A drawing on the given `canvas`, with the given display-list `items`.
     */
    constructor(canvas: Canvas, items: Item[]);
    /**
     * Append one display-list item.
     */
    push(item: Item): void;
    toString(): string;
    /**
     * The drawing canvas: output dimensions and the preamble anchor.
     */
    readonly canvas: Canvas;
    /**
     * The ordered display list: transform groups, definitions, clips and
     * drawn runs.
     */
    readonly items: Item[];
}

/**
 * A fill: the paint style plus its opacity. The opacity multiplies the
 * style's own alpha (a gradient's stop alpha, or a solid colour's implicit
 * opaque alpha); `1.0` is fully opaque, the default.
 */
export class Fill {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this fill.
     */
    clone(): Fill;
    /**
     * Whether `other` is a `Fill` with equal style and opacity.
     */
    equals(other: Fill): boolean;
    /**
     * `Fill.fromGradient(gradient)` — a gradient fill (the Rust
     * `Fill::gradient`).
     */
    static fromGradient(gradient: Gradient): Fill;
    /**
     * A fill from its style and opacity (the TypeScript wrapper defaults
     * the opacity to `1.0`, fully opaque).
     */
    constructor(style: FillStyle, opacity: number);
    /**
     * `Fill.none()` — the unfilled fill.
     */
    static none(): Fill;
    /**
     * `Fill.solid(color)` — a solid colour fill.
     */
    static solid(color: Color): Fill;
    toString(): string;
    /**
     * The fill with the given opacity (`0.0..=1.0`); returns a new `Fill`
     * (the Rust `Fill::with_opacity`).
     */
    withOpacity(opacity: number): Fill;
    /**
     * The `color` of a `"solid"` fill.
     */
    readonly color: Color;
    /**
     * The `gradient` of a `"gradient"` fill.
     */
    readonly gradient: Gradient;
    /**
     * The pattern definition `id` of a `"pattern"` or `"hatch"` fill.
     */
    readonly id: string;
    /**
     * The fill style kind: `"none"`, `"solid"`, `"pattern"`, `"hatch"` or
     * `"gradient"`.
     */
    readonly kind: string;
    /**
     * The fill opacity (`0.0..=1.0`).
     */
    readonly opacity: number;
    /**
     * The fill style.
     */
    readonly style: FillStyle;
}

/**
 * A fill style: no paint, a solid colour, a reference to a defined raster
 * or hatch pattern, or a gradient.
 *
 * `kind` is `"none"`, `"solid"`, `"pattern"` (the Rust `PatternRef`),
 * `"hatch"` (the Rust `HatchRef`) or `"gradient"`. The payload fields are
 * attributes of the matching kind; reading a field the kind does not carry
 * throws an error.
 */
export class FillStyle {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this fill style.
     */
    clone(): FillStyle;
    /**
     * Whether `other` is a `FillStyle` with equal values.
     */
    equals(other: FillStyle): boolean;
    /**
     * `FillStyle.fromGradient(gradient)` — a linear or radial gradient fill
     * (the Rust `FillStyle::Gradient`).
     */
    static fromGradient(gradient: Gradient): FillStyle;
    /**
     * `FillStyle.hatchRef(id)` — a fill through the hatch pattern
     * definition `id`.
     */
    static hatchRef(id: string): FillStyle;
    /**
     * `FillStyle.none()` — no paint.
     */
    static none(): FillStyle;
    /**
     * `FillStyle.patternRef(id)` — a fill through the raster pattern
     * definition `id`.
     */
    static patternRef(id: string): FillStyle;
    /**
     * `FillStyle.solid(color)` — a solid colour fill.
     */
    static solid(color: Color): FillStyle;
    toString(): string;
    /**
     * The `color` of a `"solid"` fill.
     */
    readonly color: Color;
    /**
     * The `gradient` of a `"gradient"` fill.
     */
    readonly gradient: Gradient;
    /**
     * The pattern definition `id` of a `"pattern"` or `"hatch"` fill.
     */
    readonly id: string;
    /**
     * The style kind: `"none"`, `"solid"`, `"pattern"`, `"hatch"` or
     * `"gradient"`.
     */
    readonly kind: string;
}

/**
 * A gradient fill: the geometry, the coordinate units, the spread rule, an
 * optional coordinate transform, and the ordered colour stops.
 *
 * The Rust `GradientKind` geometry is flattened into this class: `kind` is
 * `"linear"` or `"radial"`; `start`/`end` belong to `"linear"`,
 * `center`/`radius`/`focal`/`focalRadius` to `"radial"`. Reading a field
 * the kind does not carry throws an error.
 */
export class Gradient {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this gradient.
     */
    clone(): Gradient;
    /**
     * Whether `other` is a `Gradient` with equal values.
     */
    equals(other: Gradient): boolean;
    /**
     * `Gradient.linear(start, end, stops, units, spread, transform)` — a
     * linear gradient from `start` to `end`.
     */
    static linear(start: GradientPoint, end: GradientPoint, stops: GradientStop[], units: string, spread: string, transform?: Matrix | null): Gradient;
    /**
     * `Gradient.radial(center, radius, stops, focal, focalRadius, units,
     * spread, transform)` — a radial gradient with an optional focal
     * circle.
     */
    static radial(center: GradientPoint, radius: number, stops: GradientStop[], focal: GradientPoint | null | undefined, focal_radius: number | null | undefined, units: string, spread: string, transform?: Matrix | null): Gradient;
    toString(): string;
    /**
     * The outer circle `center` of a `"radial"` gradient.
     */
    readonly center: GradientPoint;
    /**
     * The linear axis `end` point (of a `"linear"` gradient).
     */
    readonly end: GradientPoint;
    /**
     * The optional focal circle `focalRadius` of a `"radial"` gradient.
     */
    readonly focalRadius: number | undefined;
    /**
     * The optional focal circle `focal` point of a `"radial"` gradient.
     */
    readonly focal: GradientPoint | undefined;
    /**
     * The gradient kind: `"linear"` or `"radial"`.
     */
    readonly kind: string;
    /**
     * The outer circle `radius` of a `"radial"` gradient.
     */
    readonly radius: number;
    /**
     * How the gradient behaves outside its span: `"pad"`, `"reflect"` or
     * `"repeat"`.
     */
    readonly spread: string;
    /**
     * The linear axis `start` point (of a `"linear"` gradient).
     */
    readonly start: GradientPoint;
    /**
     * The ordered colour stops.
     */
    readonly stops: GradientStop[];
    /**
     * The coordinate transform applied to the gradient's geometry, if any.
     */
    readonly transform: Matrix | undefined;
    /**
     * The coordinate space: `"object_bounding_box"` or
     * `"user_space_on_use"`.
     */
    readonly units: string;
}

/**
 * A 2D point in a gradient's coordinate space (units carried by the
 * gradient).
 */
export class GradientPoint {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this point.
     */
    clone(): GradientPoint;
    /**
     * Whether `other` is a `GradientPoint` with equal coordinates.
     */
    equals(other: GradientPoint): boolean;
    /**
     * Build a gradient coordinate-space point.
     */
    constructor(x: number, y: number);
    toString(): string;
    /**
     * The x coordinate.
     */
    readonly x: number;
    /**
     * The y coordinate.
     */
    readonly y: number;
}

/**
 * One gradient colour stop: a position along the gradient (`0.0..=1.0`)
 * and the stop's colour with its alpha (`0.0..=1.0`, `1.0` fully opaque).
 */
export class GradientStop {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this stop.
     */
    clone(): GradientStop;
    /**
     * Whether `other` is a `GradientStop` with equal values.
     */
    equals(other: GradientStop): boolean;
    /**
     * A stop at the given offset, colour, and alpha (alpha defaults to
     * `1.0`, fully opaque in the TypeScript wrapper).
     */
    constructor(offset: number, color: Color, alpha: number);
    /**
     * `GradientStop.opaque(offset, color)` — an opaque stop at the given
     * offset.
     */
    static opaque(offset: number, color: Color): GradientStop;
    toString(): string;
    /**
     * The stop alpha (`0.0..=1.0`).
     */
    readonly alpha: number;
    /**
     * The stop colour.
     */
    readonly color: Color;
    /**
     * The stop position along the gradient (`0.0..=1.0`).
     */
    readonly offset: number;
}

/**
 * A hatch pattern definition: the tile geometry drawn in the hatch colour
 * over an optional background.
 */
export class HatchPatternDef {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this definition.
     */
    clone(): HatchPatternDef;
    /**
     * Whether `other` is a `HatchPatternDef` with equal values.
     */
    equals(other: HatchPatternDef): boolean;
    /**
     * A hatch pattern definition: the definition `id`, the cross-hatch
     * `style`, the `foreground` colour, and the optional `background`
     * colour.
     */
    constructor(id: string, style: string, foreground: Color, background?: Color | null);
    toString(): string;
    readonly background: Color | undefined;
    readonly foreground: Color;
    readonly id: string;
    /**
     * The cross-hatch family.
     */
    readonly style: string;
}

/**
 * A placed embedded image: the raster payload plus its resolved placement.
 *
 * The Rust `ImageArrangement` is flattened into this class: `kind` is
 * `"calibrated"`, `"placed"`, `"body_bounds"` or `"device"`. The placement
 * fields are attributes of the matching kind; reading a field the kind
 * does not carry throws an error.
 */
export class ImageDraw {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * `ImageDraw.bodyBounds(raster, x, y, width, height)` — the
     * region-bounds family: integer `x`/`width`/`height` from the carried
     * region, and the float mapped `y`.
     */
    static bodyBounds(raster: Raster, x: number, y: number, width: number, height: number): ImageDraw;
    /**
     * `ImageDraw.calibrated(raster, width, height, x, y)` — the calibrated
     * family: `width`, `height`, `x`, `y` in mapped output units.
     */
    static calibrated(raster: Raster, width: number, height: number, x: number, y: number): ImageDraw;
    /**
     * A fresh copy of this image draw.
     */
    clone(): ImageDraw;
    /**
     * `ImageDraw.device(raster, bounds, destination, extent)` — the
     * device-resolved family: the source rectangle, destination point, and
     * destination extent, all final device values.
     */
    static device(raster: Raster, bounds: DeviceRect, destination: DevicePoint, extent: DevicePoint): ImageDraw;
    /**
     * Whether `other` is an `ImageDraw` with equal values.
     */
    equals(other: ImageDraw): boolean;
    /**
     * `ImageDraw.placed(raster, x, y, width, height)` — the placed family:
     * `x`, `y`, `width`, `height` as authored floats.
     */
    static placed(raster: Raster, x: number, y: number, width: number, height: number): ImageDraw;
    toString(): string;
    /**
     * The source `bounds` of a `device` placement.
     */
    readonly bounds: DeviceRect;
    /**
     * The `destination` point of a `device` placement.
     */
    readonly destination: DevicePoint;
    /**
     * The `extent` of a `device` placement.
     */
    readonly extent: DevicePoint;
    /**
     * `height` of `calibrated`, `placed` and `body_bounds`.
     */
    readonly height: number;
    /**
     * The image placement family: `"calibrated"`, `"placed"`,
     * `"body_bounds"` or `"device"`.
     */
    readonly kind: string;
    /**
     * The raster payload and format.
     */
    readonly raster: Raster;
    /**
     * `width` of `calibrated`, `placed` and `body_bounds`.
     */
    readonly width: number;
    /**
     * `x` of `calibrated`, `placed` and `body_bounds`.
     */
    readonly x: number;
    /**
     * `y` of `calibrated`, `placed` and `body_bounds`.
     */
    readonly y: number;
}

/**
 * One display-list item.
 *
 * `kind` is `"group_open"`, `"group_close"`, `"state_push"`, `"state_pop"`,
 * `"define_clip"`, `"define_raster_pattern"`, `"define_hatch_pattern"`,
 * `"clip_rectangle"`, `"clip_reset"`, `"clip_from_path"` or `"draw"`. The
 * payload fields are attributes of the matching kind; reading a field the
 * kind does not carry throws an error.
 */
export class Item {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * `Item.clipFromPath()` — select the current drawing path as the canvas
     * clip.
     */
    static clipFromPath(): Item;
    /**
     * `Item.clipRectangle(rect)` — intersect the canvas clip with a
     * device-space rectangle.
     */
    static clipRectangle(rect: DeviceRect): Item;
    /**
     * `Item.clipReset()` — reset the canvas clip to the default region.
     */
    static clipReset(): Item;
    /**
     * A fresh copy of this item.
     */
    clone(): Item;
    /**
     * `Item.defineClip(clip)` — define a clip: an id plus the clip shape.
     */
    static defineClip(clip: ClipDef): Item;
    /**
     * `Item.defineHatchPattern(pattern)` — define a hatch pattern.
     */
    static defineHatchPattern(pattern: HatchPatternDef): Item;
    /**
     * `Item.defineRasterPattern(pattern)` — define a raster pattern.
     */
    static defineRasterPattern(pattern: RasterPatternDef): Item;
    /**
     * Whether `other` is an `Item` with equal values.
     */
    equals(other: Item): boolean;
    /**
     * `Item.fromDraw(draw)` — a drawn run (the Rust `Item::Draw`).
     */
    static fromDraw(draw: Draw): Item;
    /**
     * `Item.groupClose()` — close the innermost open transform group.
     */
    static groupClose(): Item;
    /**
     * `Item.groupOpen(transform)` — open a transform group; all content
     * until the matching `groupClose()` is transformed.
     */
    static groupOpen(transform: Matrix): Item;
    /**
     * `Item.statePop()` — pop the innermost pushed canvas state.
     */
    static statePop(): Item;
    /**
     * `Item.statePush()` — push the canvas state (no transform change).
     */
    static statePush(): Item;
    toString(): string;
    /**
     * The clip definition of a `define_clip` item.
     */
    readonly clip: ClipDef;
    /**
     * The drawn run of a `draw` item.
     */
    readonly draw: Draw;
    /**
     * The hatch pattern definition of a `define_hatch_pattern` item.
     */
    readonly hatchPattern: HatchPatternDef;
    /**
     * The item kind.
     */
    readonly kind: string;
    /**
     * The raster pattern definition of a `define_raster_pattern` item.
     */
    readonly rasterPattern: RasterPatternDef;
    /**
     * The device rectangle of a `clip_rectangle` item.
     */
    readonly rect: DeviceRect;
    /**
     * The `transform` of a `group_open` item.
     */
    readonly transform: Matrix;
}

/**
 * One recorded loss: a stable machine-readable code and a human-readable
 * detail.
 */
export class LossEntry {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this entry.
     */
    clone(): LossEntry;
    /**
     * Whether `other` is a `LossEntry` with equal code and detail.
     */
    equals(other: LossEntry): boolean;
    /**
     * A recorded loss: its stable `code` and human-readable `detail`.
     */
    constructor(code: string, detail: string);
    /**
     * `"<code>: <detail>"`.
     */
    toString(): string;
    /**
     * The stable machine-readable loss code (for example
     * `"unsupported-element"`).
     */
    readonly code: string;
    /**
     * The human-readable detail.
     */
    readonly detail: string;
}

/**
 * The report a projection carries: empty when faithful, one entry per loss
 * when loud. It doubles as the projection error: a projection that cannot
 * run answers with a report whose entry explains the failure.
 *
 * Mutable: `push()` records one loss and `merge()` appends another
 * report's losses (the Rust `LossReport::push` / `LossReport::merge`).
 */
export class LossReport {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this report.
     */
    clone(): LossReport;
    /**
     * Whether `other` is a `LossReport` with equal entries.
     */
    equals(other: LossReport): boolean;
    /**
     * `LossReport.faithful()` — the report that lost nothing.
     */
    static faithful(): LossReport;
    /**
     * The number of recorded losses.
     */
    len(): number;
    /**
     * `LossReport.loss(code, detail)` — a one-entry report.
     */
    static loss(code: string, detail: string): LossReport;
    /**
     * Append another report's losses to this one.
     */
    merge(other: LossReport): void;
    /**
     * A report holding the given entries in order; with no entries the
     * report is faithful (the Rust `LossReport::default`).
     */
    constructor(entries: LossEntry[]);
    /**
     * Record one loss.
     */
    push(code: string, detail: string): void;
    /**
     * `"faithful projection"` or `"<code>: <detail>; ..."`.
     */
    toString(): string;
    /**
     * The recorded losses in order (fresh copies on every access).
     */
    readonly entries: LossEntry[];
    /**
     * Whether the projection lost nothing.
     */
    readonly isFaithful: boolean;
}

/**
 * A 2D affine matrix in output space: `[m11 m12; m21 m22]` plus the
 * translation `(dx, dy)`.
 */
export class Matrix {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this matrix.
     */
    clone(): Matrix;
    /**
     * Whether `other` is a `Matrix` with equal components.
     */
    equals(other: Matrix): boolean;
    /**
     * The identity matrix.
     */
    static identity(): Matrix;
    /**
     * Build a matrix from its six components.
     */
    constructor(m11: number, m12: number, m21: number, m22: number, dx: number, dy: number);
    toString(): string;
    /**
     * The `dx` translation component.
     */
    readonly dx: number;
    /**
     * The `dy` translation component.
     */
    readonly dy: number;
    /**
     * The `m11` scale component.
     */
    readonly m11: number;
    /**
     * The `m12` shear component.
     */
    readonly m12: number;
    /**
     * The `m21` shear component.
     */
    readonly m21: number;
    /**
     * The `m22` scale component.
     */
    readonly m22: number;
}

/**
 * Path geometry plus its authoring arrangement and, when resolved, the
 * drawing program the geometry expresses.
 */
export class PathDraw {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this path draw.
     */
    clone(): PathDraw;
    /**
     * Whether `other` is a `PathDraw` with equal values.
     */
    equals(other: PathDraw): boolean;
    /**
     * A drawn path: its `geometry` and the optional drawing `program`.
     */
    constructor(geometry: PathGeometry, program?: PathProgram | null);
    toString(): string;
    readonly geometry: PathGeometry;
    readonly program: PathProgram | undefined;
}

/**
 * Authored path geometry: an ordered segment list plus the pair-join style
 * of its authoring family.
 *
 * Mutable: `push(segment)` appends one segment (the Rust
 * `PathGeometry::push`).
 */
export class PathGeometry {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this geometry.
     */
    clone(): PathGeometry;
    /**
     * Whether `other` is a `PathGeometry` with equal segments and join.
     */
    equals(other: PathGeometry): boolean;
    /**
     * Authored path geometry from its pair-join style (`"tuple"` or
     * `"sequence"`) and the ordered segments.
     */
    constructor(join: string, segments: Segment[]);
    /**
     * Append one segment.
     */
    push(segment: Segment): void;
    toString(): string;
    /**
     * The pair-join style: `"tuple"` (`x,y`) or `"sequence"` (`x y`).
     */
    readonly join: string;
    /**
     * The ordered segments (fresh copies on every access).
     */
    readonly segments: Segment[];
}

/**
 * The paint attached to a drawn shape: fill, stroke, and an optional clip
 * reference (a `DefineClip` id), plus the stroke-from-fill quirk flag and
 * the run's overall opacity.
 */
export class PathPaint {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this paint.
     */
    clone(): PathPaint;
    /**
     * Whether `other` is a `PathPaint` with equal values.
     */
    equals(other: PathPaint): boolean;
    /**
     * Paint from its parts: fill, stroke, clip definition id, the
     * stroke-from-fill flag, and the overall opacity.
     */
    constructor(fill: Fill | null | undefined, stroke: Stroke | null | undefined, clip: number | null | undefined, stroke_from_fill: boolean, opacity: number);
    toString(): string;
    /**
     * The clip definition id the paint references, if any.
     */
    readonly clip: number | undefined;
    /**
     * The fill, if any.
     */
    readonly fill: Fill | undefined;
    /**
     * The run's overall opacity (`0.0..=1.0`, `1.0` fully opaque).
     */
    readonly opacity: number;
    /**
     * Whether the stroke fell back to the fill colour at the one-pixel
     * width.
     */
    readonly strokeFromFill: boolean;
    /**
     * The stroke, if any.
     */
    readonly stroke: Stroke | undefined;
}

/**
 * The drawing program a resolved path run expresses: one value per
 * distinct record sequence a lowering emits.
 *
 * `kind` is `"polygon"`, `"polyline"`, `"curves_per_contour"`,
 * `"line_from_current"`, `"curve_from_current"`, `"multi_contour"`,
 * `"figure"`, `"segments"`, `"blit"`, `"poly_bezier"` or `"circular"`.
 * The payload fields are attributes of the matching kind; reading a field
 * the kind does not carry throws an error.
 */
export class PathProgram {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * `PathProgram.blit(extent)` — a solid rectangle painted directly.
     */
    static blit(extent: DevicePoint): PathProgram;
    /**
     * `PathProgram.circular(arcForm)` — a native circular arc form, fully
     * resolved in device units.
     */
    static circular(arc_form: ArcForm): PathProgram;
    /**
     * A fresh copy of this program.
     */
    clone(): PathProgram;
    /**
     * `PathProgram.curveFromCurrent()` — a cubic run continued from the
     * carried current position.
     */
    static curveFromCurrent(): PathProgram;
    /**
     * `PathProgram.curvesPerContour()` — cubic contours, each drawn after
     * an explicit current-position move.
     */
    static curvesPerContour(): PathProgram;
    /**
     * Whether `other` is a `PathProgram` with equal values.
     */
    equals(other: PathProgram): boolean;
    /**
     * `PathProgram.figure(paint, pending, closedRegions)` — a deferred
     * figure set painted by a closing action.
     */
    static figure(paint: string, pending: boolean, closed_regions: boolean): PathProgram;
    /**
     * `PathProgram.lineFromCurrent()` — a line run continued from the
     * carried current position.
     */
    static lineFromCurrent(): PathProgram;
    /**
     * `PathProgram.multiContour(closed)` — a multi-contour region run.
     */
    static multiContour(closed: boolean): PathProgram;
    /**
     * `PathProgram.polyBezier(prefix)` — cubic contours in one poly-cubic
     * record, after an optional current-position move.
     */
    static polyBezier(prefix?: DevicePoint | null): PathProgram;
    /**
     * `PathProgram.polygon()` — one closed contour region.
     */
    static polygon(): PathProgram;
    /**
     * `PathProgram.polyline()` — one open contour run.
     */
    static polyline(): PathProgram;
    /**
     * `PathProgram.segments()` — absolute segments, each from its own move.
     */
    static segments(): PathProgram;
    toString(): string;
    /**
     * The `arcForm` of a `circular` program.
     */
    readonly arcForm: ArcForm;
    /**
     * Whether a `figure` program carries its contours as one multi-contour
     * region inside the figure.
     */
    readonly closedRegions: boolean;
    /**
     * The `closed` flag of a `multi_contour` program.
     */
    readonly closed: boolean;
    /**
     * The blit `extent` of a `blit` program.
     */
    readonly extent: DevicePoint;
    /**
     * The program kind.
     */
    readonly kind: string;
    /**
     * The closing painting action of a `figure` program: `"fill"`,
     * `"stroke"` or `"stroke_fill"`.
     */
    readonly paint: string;
    /**
     * Whether a `figure` program leaves its figure unpainted.
     */
    readonly pending: boolean;
    /**
     * The optional current-position `prefix` of a `poly_bezier` program.
     */
    readonly prefix: DevicePoint | undefined;
}

/**
 * The preamble anchor: a translate applied to all content.
 */
export class Preamble {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this preamble.
     */
    clone(): Preamble;
    /**
     * Whether `other` is a `Preamble` with equal values.
     */
    equals(other: Preamble): boolean;
    /**
     * The preamble anchor: the translate `(tx, ty)` applied to all content.
     */
    constructor(tx: number, ty: number);
    toString(): string;
    /**
     * The x translation applied to all content.
     */
    readonly tx: number;
    /**
     * The y translation applied to all content.
     */
    readonly ty: number;
}

/**
 * A drawn run's carried provenance payload.
 *
 * `kind` is `"rect_text"`, `"stroke_color"` or `"jpeg"`. `rect` belongs to
 * `"rect_text"` and `color` to `"stroke_color"`; reading a field the kind
 * does not carry throws an error.
 */
export class Provenance {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this provenance payload.
     */
    clone(): Provenance;
    /**
     * Whether `other` is a `Provenance` with equal values.
     */
    equals(other: Provenance): boolean;
    /**
     * `Provenance.jpeg()` — a JPEG media payload.
     */
    static jpeg(): Provenance;
    /**
     * `Provenance.rectText(rect)` — a rectangle's textual attribute values
     * plus its reference hex fill.
     */
    static rectText(rect: BareRect): Provenance;
    /**
     * `Provenance.strokeColor(color)` — a stroke's resolved colour.
     */
    static strokeColor(color: Color): Provenance;
    toString(): string;
    /**
     * The `color` of a `stroke_color` provenance.
     */
    readonly color: Color;
    /**
     * `"rect_text"`, `"stroke_color"` or `"jpeg"`.
     */
    readonly kind: string;
    /**
     * The `rect` of a `rect_text` provenance.
     */
    readonly rect: BareRect;
}

/**
 * An embedded raster payload: opaque bytes plus their format.
 *
 * `format` is `"png"` or `"jpeg"`; `zeroPadded` is carried only by JPEG
 * (whether the payload was zero-padded to a triple boundary, a
 * reference-emission quirk). Reading `zeroPadded` on a PNG raster throws an
 * error.
 */
export class Raster {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this raster payload.
     */
    clone(): Raster;
    /**
     * Whether `other` is a `Raster` with equal format and payload.
     */
    equals(other: Raster): boolean;
    /**
     * `Raster.jpeg(payload, zeroPadded)` — a JPEG raster payload.
     */
    static jpeg(payload: Uint8Array | number[], zero_padded: boolean): Raster;
    /**
     * A raster payload: its `format` (`"png"` or `"jpeg"`), the `payload`
     * bytes, and the JPEG `zeroPadded` flag.
     */
    constructor(format: string, payload: Uint8Array | number[], zero_padded: boolean);
    /**
     * `Raster.png(payload)` — a PNG raster payload.
     */
    static png(payload: Uint8Array | number[]): Raster;
    toString(): string;
    /**
     * The payload format: `"png"` or `"jpeg"`.
     */
    readonly format: string;
    /**
     * The payload bytes.
     */
    readonly payload: Uint8Array;
    /**
     * Whether a JPEG payload was zero-padded to a triple boundary.
     */
    readonly zeroPadded: boolean;
}

/**
 * A raster pattern definition: an embedded image plus the pattern wrapper
 * that fills reference it. Width/height are the image's pixel dimensions.
 */
export class RasterPatternDef {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this definition.
     */
    clone(): RasterPatternDef;
    /**
     * Whether `other` is a `RasterPatternDef` with equal values.
     */
    equals(other: RasterPatternDef): boolean;
    /**
     * A raster pattern definition: the definition `id`, the embedded
     * `raster` payload, and the image's pixel `width` and `height`.
     */
    constructor(id: number, raster: Raster, width: number, height: number);
    toString(): string;
    readonly height: number;
    readonly id: number;
    readonly raster: Raster;
    readonly width: number;
}

/**
 * One path segment in output space.
 *
 * `kind` is `"move_to"`, `"line_to"`, `"cubic_to"`, `"arc_to"` or
 * `"close"`. The coordinate fields are attributes of the matching kind;
 * reading a field the kind does not carry throws an error.
 */
export class Segment {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * `Segment.arcTo(rx, ry, rotation, large, sweep, x, y)` — append an
     * elliptical arc to `(x, y)`.
     */
    static arcTo(rx: number, ry: number, rotation: number, large: boolean, sweep: boolean, x: number, y: number): Segment;
    /**
     * A fresh copy of this segment.
     */
    clone(): Segment;
    /**
     * `Segment.close()` — close the current subpath.
     */
    static close(): Segment;
    /**
     * `Segment.cubicTo(x1, y1, x2, y2, x, y)` — append a cubic Bézier curve.
     */
    static cubicTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number): Segment;
    /**
     * Whether `other` is a `Segment` of the same kind with equal values.
     */
    equals(other: Segment): boolean;
    /**
     * `Segment.lineTo(x, y)` — append a straight line to `(x, y)`.
     */
    static lineTo(x: number, y: number): Segment;
    /**
     * `Segment.moveTo(x, y)` — start a new subpath at `(x, y)`.
     */
    static moveTo(x: number, y: number): Segment;
    toString(): string;
    /**
     * The segment kind.
     */
    readonly kind: string;
    /**
     * The `large` extent-choice flag of `arc_to`.
     */
    readonly large: boolean;
    /**
     * The axis `rotation` of `arc_to`.
     */
    readonly rotation: number;
    /**
     * The `rx` extent of `arc_to`.
     */
    readonly rx: number;
    /**
     * The `ry` extent of `arc_to`.
     */
    readonly ry: number;
    /**
     * The `sweep` extent-choice flag of `arc_to`.
     */
    readonly sweep: boolean;
    /**
     * First control point `x1` of `cubic_to`.
     */
    readonly x1: number;
    /**
     * Second control point `x2` of `cubic_to`.
     */
    readonly x2: number;
    /**
     * The end-point `x` of `move_to`, `line_to`, `cubic_to` and `arc_to`.
     */
    readonly x: number;
    /**
     * First control point `y1` of `cubic_to`.
     */
    readonly y1: number;
    /**
     * Second control point `y2` of `cubic_to`.
     */
    readonly y2: number;
    /**
     * The end-point `y` of `move_to`, `line_to`, `cubic_to` and `arc_to`.
     */
    readonly y: number;
}

/**
 * The geometry of a drawn shape in output space.
 *
 * The Rust `ShapeKind` is flattened into this class: `kind` is `"rect"`,
 * `"rounded_rect"` or `"ellipse"`; the geometry fields are attributes of
 * the matching kind and reading a field the kind does not carry throws an
 * error.
 */
export class ShapeDraw {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this shape.
     */
    clone(): ShapeDraw;
    /**
     * `ShapeDraw.ellipse(cx, cy, rx, ry)` — an ellipse centred on `(cx, cy)`
     * with extents `rx` and `ry`.
     */
    static ellipse(cx: number, cy: number, rx: number, ry: number): ShapeDraw;
    /**
     * Whether `other` is a `ShapeDraw` with equal values.
     */
    equals(other: ShapeDraw): boolean;
    /**
     * `ShapeDraw.rect(x, y, width, height)` — a rectangle.
     */
    static rect(x: number, y: number, width: number, height: number): ShapeDraw;
    /**
     * `ShapeDraw.roundedRect(x, y, width, height, rx, ry)` — a rounded
     * rectangle with corner radii `rx` and `ry`.
     */
    static roundedRect(x: number, y: number, width: number, height: number, rx: number, ry: number): ShapeDraw;
    toString(): string;
    /**
     * `cx` of `ellipse`.
     */
    readonly cx: number;
    /**
     * `cy` of `ellipse`.
     */
    readonly cy: number;
    /**
     * `height` of `rect` and `rounded_rect`.
     */
    readonly height: number;
    /**
     * The shape kind: `"rect"`, `"rounded_rect"` or `"ellipse"`.
     */
    readonly kind: string;
    /**
     * `rx` of `rounded_rect` and `ellipse`.
     */
    readonly rx: number;
    /**
     * `ry` of `rounded_rect` and `ellipse`.
     */
    readonly ry: number;
    /**
     * `width` of `rect` and `rounded_rect`.
     */
    readonly width: number;
    /**
     * `x` of `rect` and `rounded_rect`.
     */
    readonly x: number;
    /**
     * `y` of `rect` and `rounded_rect`.
     */
    readonly y: number;
}

/**
 * A stroke, resolved by the producing transformer.
 *
 * `kind` is `"solid"`, `"none_with_zero_width"` or `"from_fill"`. The
 * `solid` variant carries `color`, `width`, `dash`, `cap`, `join`,
 * `miterLimit` and `opacity`; `from_fill` carries `color`. Other kinds
 * throw an error for a field they do not carry.
 */
export class Stroke {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this stroke.
     */
    clone(): Stroke;
    /**
     * Whether `other` is a `Stroke` with equal values.
     */
    equals(other: Stroke): boolean;
    /**
     * `Stroke.fromFill(color)` — the unpainted-pen quirk: the stroke falls
     * back to the fill colour at the one-pixel form.
     */
    static fromFill(color: Color): Stroke;
    /**
     * `Stroke.noneWithZeroWidth()` — stroke suppressed with a zero width
     * (the doubly-unpainted quirk).
     */
    static noneWithZeroWidth(): Stroke;
    /**
     * `Stroke.solid(color, width, dash, cap, join, miterLimit, opacity)` —
     * a painted stroke.
     */
    static solid(color: Color, width: Width, dash: Float64Array | number[] | null | undefined, cap: string | null | undefined, join: string | null | undefined, miter_limit: number | null | undefined, opacity: number): Stroke;
    toString(): string;
    /**
     * The line cap of a `solid` stroke (`"round"`, `"square"` or `"butt"`),
     * or `undefined`.
     */
    readonly cap: string | undefined;
    /**
     * The stroke `color`.
     */
    readonly color: Color;
    /**
     * The dash pattern (in output units) of a `solid` stroke, or
     * `undefined`.
     */
    readonly dash: Float64Array | undefined;
    /**
     * The line join of a `solid` stroke (`"round"`, `"bevel"` or
     * `"miter"`), or `undefined`.
     */
    readonly join: string | undefined;
    /**
     * The stroke kind: `"solid"`, `"none_with_zero_width"` or `"from_fill"`.
     */
    readonly kind: string;
    /**
     * The miter limit of a `solid` stroke whose join is `"miter"`, or
     * `undefined`.
     */
    readonly miterLimit: number | undefined;
    /**
     * The stroke opacity (`0.0..=1.0`) of a `solid` stroke.
     */
    readonly opacity: number;
    /**
     * The resolved `width` of a `solid` stroke.
     */
    readonly width: Width;
}

/**
 * A text run in output space: resolved placement, font identity, anchors,
 * and content.
 *
 * `anchor` is `"start"`, `"middle"` or `"end"`; `baseline` is `"at_y"` or
 * `"raised"`. `color` defaults to black (`Color(0, 0, 0)`) in the
 * TypeScript wrapper.
 */
export class TextDraw {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this text run.
     */
    clone(): TextDraw;
    /**
     * Whether `other` is a `TextDraw` with equal values.
     */
    equals(other: TextDraw): boolean;
    /**
     * A text run: placement (`x`, `y`, `font_height`), `content`, and the
     * optional font facts.
     */
    constructor(x: number, y: number, font_height: number, content: string, face: string | null | undefined, color: Color | null | undefined, rotation: number | null | undefined, italic: boolean, underline: boolean, strikeout: boolean, weight: number, anchor: string, baseline: string, native: TextNative | null | undefined, font_continuation: boolean, device_run?: TextRun | null);
    toString(): string;
    /**
     * The horizontal anchor: `"start"`, `"middle"` or `"end"`.
     */
    readonly anchor: string;
    /**
     * The vertical placement: `"at_y"` or `"raised"`.
     */
    readonly baseline: string;
    /**
     * The run colour.
     */
    readonly color: Color;
    /**
     * The text content.
     */
    readonly content: string;
    /**
     * The run's resolved device facts, if any.
     */
    readonly deviceRun: TextRun | undefined;
    /**
     * The font family identity, or `undefined` when the run carries none.
     */
    readonly face: string | undefined;
    /**
     * Whether the run continues the previous run's font state.
     */
    readonly fontContinuation: boolean;
    /**
     * The resolved font height in output units.
     */
    readonly fontHeight: number;
    /**
     * Whether the run is italic.
     */
    readonly italic: boolean;
    /**
     * The recovered native font facts, if any.
     */
    readonly native: TextNative | undefined;
    /**
     * The whole-degree rotation, when the font carries an escapement.
     */
    readonly rotation: number | undefined;
    /**
     * Whether the run is struck out.
     */
    readonly strikeout: boolean;
    /**
     * Whether the run is underlined.
     */
    readonly underline: boolean;
    /**
     * The font weight (zero weights are omitted at emission).
     */
    readonly weight: number;
    /**
     * The run's x coordinate in output space.
     */
    readonly x: number;
    /**
     * The run's y coordinate in output space.
     */
    readonly y: number;
}

/**
 * The recovered native font facts of a canonical rotated text run.
 */
export class TextNative {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of these facts.
     */
    clone(): TextNative;
    /**
     * Whether `other` is a `TextNative` with equal values.
     */
    equals(other: TextNative): boolean;
    /**
     * Recovered native font facts: the escapement (tenths of a degree) and
     * the optional native height and baseline.
     */
    constructor(escapement: number, height?: number | null, y?: number | null);
    toString(): string;
    /**
     * The escapement in tenths of a degree.
     */
    readonly escapement: number;
    /**
     * The recovered native height, if any.
     */
    readonly height: number | undefined;
    /**
     * The recovered native baseline, if any.
     */
    readonly y: number | undefined;
}

/**
 * A text run's resolved device facts: the declared bounds, the reference
 * point, the selected font identity bytes, and the alignment mode.
 */
export class TextRun {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of these device facts.
     */
    clone(): TextRun;
    /**
     * Whether `other` is a `TextRun` with equal values.
     */
    equals(other: TextRun): boolean;
    /**
     * Resolved device facts from its bounds, reference point, font identity
     * bytes, and alignment mode.
     */
    constructor(bounds: DeviceRect, reference: DevicePoint, font: Uint8Array | number[], align: number);
    toString(): string;
    /**
     * The alignment mode.
     */
    readonly align: number;
    /**
     * The declared run bounds (device units).
     */
    readonly bounds: DeviceRect;
    /**
     * The selected font identity bytes.
     */
    readonly font: Uint8Array;
    /**
     * The reference point (device units).
     */
    readonly reference: DevicePoint;
}

/**
 * A resolved stroke width.
 *
 * `kind` is `"one_pixel"`, `"one_legacy"`, `"scaled"`, `"count"` or
 * `"zero"`; `value` is the width of a `"scaled"` or `"count"` width.
 */
export class Width {
    private constructor();
    free(): void;
    [Symbol.dispose](): void;
    /**
     * A fresh copy of this width.
     */
    clone(): Width;
    /**
     * `Width.count(value)` — a raw count width (an unscaled integer).
     */
    static count(value: number): Width;
    /**
     * Whether `other` is a `Width` of the same kind with equal values.
     */
    equals(other: Width): boolean;
    /**
     * `Width.oneLegacy()` — the legacy numeric one form.
     */
    static oneLegacy(): Width;
    /**
     * `Width.onePixel()` — the literal one-pixel width.
     */
    static onePixel(): Width;
    /**
     * `Width.scaled(value)` — a scaled width in output units.
     */
    static scaled(value: number): Width;
    toString(): string;
    /**
     * `Width.zero()` — the zero width.
     */
    static zero(): Width;
    /**
     * The width form.
     */
    readonly kind: string;
    /**
     * The width value of a `"scaled"` or `"count"` width.
     */
    readonly value: number;
}

/**
 * The package version (`"0.1.0"`), from `Cargo.toml`.
 */
export function version(): string;
