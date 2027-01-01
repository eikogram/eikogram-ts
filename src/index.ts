//! TypeScript bindings for the Eikogram Drawing Model (EKM) — the
//! format-neutral vector drawing super-model: one internal model for
//! *drawing* semantics, of which file formats are encodings.
//!
//! The wasm build lives in `vendor/eikogram-wasm/` (wasm-bindgen nodejs
//! target, built from the `eikogram` crate version in `Cargo.toml` — see
//! `BUILT_FROM`). This module loads it lazily and exposes the package API:
//! the model value classes (`Color`, `Fill`, `Stroke`, `Gradient`, `Draw`,
//! `Item`, ...), the mutable `Drawing`, `PathGeometry` and `LossReport`,
//! value equality (`equals`), the projection `LossError`, and `VERSION`.

import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import type * as Wasm from "../vendor/eikogram-wasm/eikogram_wasm.js";

/** The package version (`"0.1.0"`), from `Cargo.toml`. */
export const VERSION = "0.1.0";

/** Base class for eikogram errors. */
export class EikogramError extends Error {
  constructor(message?: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "EikogramError";
  }
}

/**
 * A projection that cannot proceed faithfully: it lost content the drawing
 * model cannot carry.
 *
 * Raised by {@link LossReport.raiseForLoss}; `loss` holds the
 * {@link LossReport} naming every loss.
 */
export class LossError extends EikogramError {
  /** The report naming every loss. */
  readonly loss: LossReport;

  constructor(message: string, loss: LossReport) {
    super(message);
    this.name = "LossError";
    this.loss = loss;
  }
}

/** How coordinate pairs join in the linear form of authored geometry. */
export type CoordJoin = "tuple" | "sequence";

/** The kind of a path segment. */
export type SegmentKind = "move_to" | "line_to" | "cubic_to" | "arc_to" | "close";

/** A hatch pattern's line layout (the six reference cross-hatch families). */
export type HatchStyle =
  | "horizontal"
  | "vertical"
  | "forward_diagonal"
  | "back_diagonal"
  | "cross"
  | "diagonal_cross";

/** A stroke line cap. */
export type LineCap = "round" | "square" | "butt";

/** A stroke line join. */
export type LineJoin = "round" | "bevel" | "miter";

/** The horizontal anchor of a text run. */
export type TextAnchor = "start" | "middle" | "end";

/** The vertical placement of a text run. */
export type BaselineMode = "at_y" | "raised";

/** The painting action that closes a deferred figure. */
export type FigurePaint = "fill" | "stroke" | "stroke_fill";

/** The geometry of a gradient: a linear axis or a radial circle. */
export type GradientKind = "linear" | "radial";

/** The coordinate space a gradient's geometry is expressed in. */
export type GradientUnits = "object_bounding_box" | "user_space_on_use";

/** How a gradient behaves outside the span of its geometry. */
export type GradientSpread = "pad" | "reflect" | "repeat";

/**
 * A fill style kind (`"pattern"` is the Rust `PatternRef`, `"hatch"` the
 * Rust `HatchRef`).
 */
export type FillKind = "none" | "solid" | "pattern" | "hatch" | "gradient";

/** A resolved stroke width form. */
export type WidthKind = "one_pixel" | "one_legacy" | "scaled" | "count" | "zero";

/** A stroke kind. */
export type StrokeKind = "solid" | "none_with_zero_width" | "from_fill";

/** How a drawn shape's paint attaches to its geometry. */
export type ArrangementKind =
  | "region_stroke_first"
  | "region_fill_first"
  | "contour_open"
  | "deferred_path"
  | "form_closed"
  | "attr_map"
  | "solid_rect_fill"
  | "bare_shape";

/** A drawn run's carried provenance payload kind. */
export type ProvenanceKind = "rect_text" | "stroke_color" | "jpeg";

/** A drawn shape geometry kind. */
export type ShapeKind = "rect" | "rounded_rect" | "ellipse";

/** The drawing program a resolved path run expresses. */
export type PathProgramKind =
  | "polygon"
  | "polyline"
  | "curves_per_contour"
  | "line_from_current"
  | "curve_from_current"
  | "multi_contour"
  | "figure"
  | "segments"
  | "blit"
  | "poly_bezier"
  | "circular";

/** The native circular arc family. */
export type ArcKind = "arc" | "chord" | "pie";

/** The placement family of an embedded image. */
export type ImageArrangementKind = "calibrated" | "placed" | "body_bounds" | "device";

/** The drawn geometry kind of a run. */
export type DrawBodyKind = "shape" | "path" | "text" | "image" | "bare_rect";

/** A display-list item kind. */
export type ItemKind =
  | "group_open"
  | "group_close"
  | "state_push"
  | "state_pop"
  | "define_clip"
  | "define_raster_pattern"
  | "define_hatch_pattern"
  | "clip_rectangle"
  | "clip_reset"
  | "clip_from_path"
  | "draw";

/** The payload format of a raster reference. */
export type RasterFormat = "png" | "jpeg";

/** The clip shape kind. */
export type ClipShapeKind = "bounds" | "path";

/** The resolved device brush kind. */
export type DeviceBrushKind = "solid" | "pattern";

// The wasm build lives outside the compiled tree, so resolve it against the
// package root at runtime. Loading is deferred to the first use: importing
// this module costs nothing.
const INNER: unique symbol = Symbol("eikogram.inner");

const packageRoot = (() => {
  let dir = dirname(fileURLToPath(import.meta.url));
  for (; !existsSync(join(dir, "package.json")); dir = dirname(dir)) {
    if (dir === dirname(dir)) throw new Error("package.json not found above the eikogram module");
  }
  return dir;
})();

const require = createRequire(import.meta.url);
type WasmModule = typeof import("../vendor/eikogram-wasm/eikogram_wasm.js");
let wasmModule: WasmModule | null = null;

function wasm(): WasmModule {
  if (wasmModule === null) {
    wasmModule = require(join(packageRoot, "vendor", "eikogram-wasm", "eikogram_wasm.cjs")) as WasmModule;
  }
  return wasmModule;
}

/** Run a wasm call, converting its error into an {@link EikogramError}. */
function call<T>(run: () => T): T {
  try {
    return run();
  } catch (error) {
    if (error instanceof EikogramError) throw error;
    throw new EikogramError(error instanceof Error ? error.message : String(error), {
      cause: error,
    });
  }
}

/** Wrap a raw wasm handle in its public value class. */
function fromWasm<T>(cls: { prototype: T }, inner: unknown): T {
  return Object.assign(Object.create(cls.prototype as object), { [INNER]: inner }) as T;
}

function bytes(value: Uint8Array | readonly number[]): Uint8Array<ArrayBufferLike> | number[] {
  return value instanceof Uint8Array ? value : Array.from(value);
}

/**
 * A 2D affine matrix in output space: `[m11 m12; m21 m22]` plus the
 * translation `(dx, dy)`.
 */
export class Matrix {
  readonly [INNER]: Wasm.Matrix;

  constructor(m11: number, m12: number, m21: number, m22: number, dx: number, dy: number) {
    this[INNER] = new (wasm().Matrix)(m11, m12, m21, m22, dx, dy);
  }

  /** The identity matrix. */
  static identity(): Matrix {
    return fromWasm(Matrix, wasm().Matrix.identity());
  }

  /** The `m11` scale component. */
  get m11(): number {
    return this[INNER].m11;
  }

  /** The `m12` shear component. */
  get m12(): number {
    return this[INNER].m12;
  }

  /** The `m21` shear component. */
  get m21(): number {
    return this[INNER].m21;
  }

  /** The `m22` scale component. */
  get m22(): number {
    return this[INNER].m22;
  }

  /** The `dx` translation component. */
  get dx(): number {
    return this[INNER].dx;
  }

  /** The `dy` translation component. */
  get dy(): number {
    return this[INNER].dy;
  }

  /** Whether `other` is a `Matrix` with equal components. */
  equals(other: unknown): boolean {
    return other instanceof Matrix && this[INNER].equals(other[INNER]);
  }

  /** A fresh copy of this matrix. */
  clone(): Matrix {
    return fromWasm(Matrix, this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * One path segment in output space.
 *
 * `kind` is `"move_to"`, `"line_to"`, `"cubic_to"`, `"arc_to"` or
 * `"close"`. The coordinate fields are attributes of the matching kind;
 * reading a field the kind does not carry throws an {@link EikogramError}.
 */
export class Segment {
  readonly [INNER]: Wasm.Segment;

  private constructor(inner: Wasm.Segment) {
    this[INNER] = inner;
  }

  /** Start a new subpath at `(x, y)`. */
  static moveTo(x: number, y: number): Segment {
    return fromWasm(Segment, wasm().Segment.moveTo(x, y));
  }

  /** Append a straight line to `(x, y)`. */
  static lineTo(x: number, y: number): Segment {
    return fromWasm(Segment, wasm().Segment.lineTo(x, y));
  }

  /** Append a cubic Bézier curve. */
  static cubicTo(x1: number, y1: number, x2: number, y2: number, x: number, y: number): Segment {
    return fromWasm(Segment, wasm().Segment.cubicTo(x1, y1, x2, y2, x, y));
  }

  /** Append an elliptical arc to `(x, y)`. */
  static arcTo(
    rx: number,
    ry: number,
    rotation: number,
    large: boolean,
    sweep: boolean,
    x: number,
    y: number,
  ): Segment {
    return fromWasm(Segment, wasm().Segment.arcTo(rx, ry, rotation, large, sweep, x, y));
  }

  /** Close the current subpath. */
  static close(): Segment {
    return fromWasm(Segment, wasm().Segment.close());
  }

  /** The segment kind. */
  get kind(): SegmentKind {
    return this[INNER].kind as SegmentKind;
  }

  /** The end-point `x` of `move_to`, `line_to`, `cubic_to` and `arc_to`. */
  get x(): number {
    return call(() => this[INNER].x);
  }

  /** The end-point `y` of `move_to`, `line_to`, `cubic_to` and `arc_to`. */
  get y(): number {
    return call(() => this[INNER].y);
  }

  /** First control point `x1` of `cubic_to`. */
  get x1(): number {
    return call(() => this[INNER].x1);
  }

  /** First control point `y1` of `cubic_to`. */
  get y1(): number {
    return call(() => this[INNER].y1);
  }

  /** Second control point `x2` of `cubic_to`. */
  get x2(): number {
    return call(() => this[INNER].x2);
  }

  /** Second control point `y2` of `cubic_to`. */
  get y2(): number {
    return call(() => this[INNER].y2);
  }

  /** The `rx` extent of `arc_to`. */
  get rx(): number {
    return call(() => this[INNER].rx);
  }

  /** The `ry` extent of `arc_to`. */
  get ry(): number {
    return call(() => this[INNER].ry);
  }

  /** The axis `rotation` of `arc_to`. */
  get rotation(): number {
    return call(() => this[INNER].rotation);
  }

  /** The `large` extent-choice flag of `arc_to`. */
  get large(): boolean {
    return call(() => this[INNER].large);
  }

  /** The `sweep` extent-choice flag of `arc_to`. */
  get sweep(): boolean {
    return call(() => this[INNER].sweep);
  }

  /** Whether `other` is a `Segment` of the same kind with equal values. */
  equals(other: unknown): boolean {
    return other instanceof Segment && this[INNER].equals(other[INNER]);
  }

  /** A fresh copy of this segment. */
  clone(): Segment {
    return new Segment(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * Authored path geometry: an ordered segment list plus the pair-join style
 * of its authoring family.
 *
 * Mutable: `push(segment)` appends one segment; `segments` returns a fresh
 * array copy of the current segments.
 */
export class PathGeometry {
  readonly [INNER]: Wasm.PathGeometry;

  constructor(join: CoordJoin = "tuple", segments: readonly Segment[] = []) {
    this[INNER] = call(
      () =>
        new (wasm().PathGeometry)(
          join,
          segments.map((segment) => segment[INNER].clone()),
        ),
    );
  }

  /** The ordered segments (fresh copies on every access). */
  get segments(): Segment[] {
    return this[INNER].segments.map((segment) => fromWasm(Segment, segment));
  }

  /** The pair-join style: `"tuple"` (`x,y`) or `"sequence"` (`x y`). */
  get join(): CoordJoin {
    return this[INNER].join as CoordJoin;
  }

  /** Append one segment. */
  push(segment: Segment): void {
    this[INNER].push(segment[INNER]);
  }

  /** Whether `other` is a `PathGeometry` with equal segments and join. */
  equals(other: unknown): boolean {
    return other instanceof PathGeometry && this[INNER].equals(other[INNER]);
  }

  /** A fresh copy of this geometry. */
  clone(): PathGeometry {
    return fromWasm(PathGeometry, this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * An opaque sRGB colour carried channel-wise. Alpha is carried by the paint
 * (the fill's, stroke's, or gradient stop's opacity), never by the colour.
 */
export class Color {
  readonly [INNER]: Wasm.Color;

  constructor(red: number, green: number, blue: number) {
    this[INNER] = call(() => new (wasm().Color)(red, green, blue));
  }

  /** `(0, 0, 0)`. */
  static black(): Color {
    return fromWasm(Color, wasm().Color.black());
  }

  /** `(255, 255, 255)`. */
  static white(): Color {
    return fromWasm(Color, wasm().Color.white());
  }

  /** The red channel (0-255). */
  get red(): number {
    return this[INNER].red;
  }

  /** The green channel (0-255). */
  get green(): number {
    return this[INNER].green;
  }

  /** The blue channel (0-255). */
  get blue(): number {
    return this[INNER].blue;
  }

  /** Whether `other` is a `Color` with equal channels. */
  equals(other: unknown): boolean {
    return other instanceof Color && this[INNER].equals(other[INNER]);
  }

  /** A fresh copy of this colour. */
  clone(): Color {
    return fromWasm(Color, this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** A 2D point in a gradient's coordinate space. */
export class GradientPoint {
  readonly [INNER]: Wasm.GradientPoint;

  constructor(x: number, y: number) {
    this[INNER] = new (wasm().GradientPoint)(x, y);
  }

  /** The x coordinate. */
  get x(): number {
    return this[INNER].x;
  }

  /** The y coordinate. */
  get y(): number {
    return this[INNER].y;
  }

  equals(other: unknown): boolean {
    return other instanceof GradientPoint && this[INNER].equals(other[INNER]);
  }

  clone(): GradientPoint {
    return fromWasm(GradientPoint, this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * One gradient colour stop: a position along the gradient (`0.0..=1.0`)
 * and the stop's colour with its alpha (`0.0..=1.0`, `1.0` fully opaque).
 */
export class GradientStop {
  readonly [INNER]: Wasm.GradientStop;

  constructor(offset: number, color: Color, alpha = 1.0) {
    this[INNER] = new (wasm().GradientStop)(offset, color[INNER], alpha);
  }

  /** An opaque stop at the given offset. */
  static opaque(offset: number, color: Color): GradientStop {
    return fromWasm(GradientStop, wasm().GradientStop.opaque(offset, color[INNER]));
  }

  /** The stop position along the gradient (`0.0..=1.0`). */
  get offset(): number {
    return this[INNER].offset;
  }

  /** The stop colour. */
  get color(): Color {
    return fromWasm(Color, this[INNER].color);
  }

  /** The stop alpha (`0.0..=1.0`). */
  get alpha(): number {
    return this[INNER].alpha;
  }

  equals(other: unknown): boolean {
    return other instanceof GradientStop && this[INNER].equals(other[INNER]);
  }

  clone(): GradientStop {
    return fromWasm(GradientStop, this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options shared by {@link Gradient.linear} and {@link Gradient.radial}. */
export interface GradientOptions {
  /** The coordinate space (default `"object_bounding_box"`). */
  units?: GradientUnits;
  /** How the gradient behaves outside its span (default `"pad"`). */
  spread?: GradientSpread;
  /** A coordinate transform applied to the gradient's geometry. */
  transform?: Matrix;
}

/** Options for {@link Gradient.radial}. */
export interface RadialGradientOptions extends GradientOptions {
  /** The optional focal circle point (defaults to the centre, zero radius). */
  focal?: GradientPoint;
  /** The optional focal circle radius. */
  focalRadius?: number;
}

/**
 * A gradient fill: the geometry, the coordinate units, the spread rule, an
 * optional coordinate transform, and the ordered colour stops.
 *
 * The Rust `GradientKind` geometry is flattened into this class: `kind` is
 * `"linear"` or `"radial"`; `start`/`end` belong to `"linear"`,
 * `center`/`radius`/`focal`/`focalRadius` to `"radial"`. Reading a field
 * the kind does not carry throws an {@link EikogramError}.
 */
export class Gradient {
  readonly [INNER]: Wasm.Gradient;

  private constructor(inner: Wasm.Gradient) {
    this[INNER] = inner;
  }

  /** A linear gradient from `start` to `end` (the Rust `Gradient::linear`). */
  static linear(
    start: GradientPoint,
    end: GradientPoint,
    stops: readonly GradientStop[],
    options: GradientOptions = {},
  ): Gradient {
    return new Gradient(
      call(() =>
        wasm().Gradient.linear(
          start[INNER],
          end[INNER],
          stops.map((stop) => stop[INNER].clone()),
          options.units ?? "object_bounding_box",
          options.spread ?? "pad",
          options.transform === undefined ? undefined : options.transform[INNER].clone(),
        ),
      ),
    );
  }

  /** A radial gradient with an optional focal circle (the Rust `Gradient::radial`). */
  static radial(
    center: GradientPoint,
    radius: number,
    stops: readonly GradientStop[],
    options: RadialGradientOptions = {},
  ): Gradient {
    return new Gradient(
      call(() =>
        wasm().Gradient.radial(
          center[INNER],
          radius,
          stops.map((stop) => stop[INNER].clone()),
          options.focal === undefined ? undefined : options.focal[INNER].clone(),
          options.focalRadius,
          options.units ?? "object_bounding_box",
          options.spread ?? "pad",
          options.transform === undefined ? undefined : options.transform[INNER].clone(),
        ),
      ),
    );
  }

  /** The gradient kind: `"linear"` or `"radial"`. */
  get kind(): GradientKind {
    return this[INNER].kind as GradientKind;
  }

  /** The linear axis `start` point (of a `"linear"` gradient). */
  get start(): GradientPoint {
    return fromWasm(GradientPoint, call(() => this[INNER].start));
  }

  /** The linear axis `end` point (of a `"linear"` gradient). */
  get end(): GradientPoint {
    return fromWasm(GradientPoint, call(() => this[INNER].end));
  }

  /** The outer circle `center` of a `"radial"` gradient. */
  get center(): GradientPoint {
    return fromWasm(GradientPoint, call(() => this[INNER].center));
  }

  /** The outer circle `radius` of a `"radial"` gradient. */
  get radius(): number {
    return call(() => this[INNER].radius);
  }

  /** The optional focal circle `focal` point of a `"radial"` gradient. */
  get focal(): GradientPoint | undefined {
    const focal = call(() => this[INNER].focal);
    return focal === undefined ? undefined : fromWasm(GradientPoint, focal);
  }

  /** The optional focal circle `focalRadius` of a `"radial"` gradient. */
  get focalRadius(): number | undefined {
    return call(() => this[INNER].focalRadius);
  }

  /** The coordinate space: `"object_bounding_box"` or `"user_space_on_use"`. */
  get units(): GradientUnits {
    return this[INNER].units as GradientUnits;
  }

  /** How the gradient behaves outside its span. */
  get spread(): GradientSpread {
    return this[INNER].spread as GradientSpread;
  }

  /** The coordinate transform applied to the gradient's geometry, if any. */
  get transform(): Matrix | undefined {
    const transform = this[INNER].transform;
    return transform === undefined ? undefined : fromWasm(Matrix, transform);
  }

  /** The ordered colour stops. */
  get stops(): GradientStop[] {
    return this[INNER].stops.map((stop) => fromWasm(GradientStop, stop));
  }

  equals(other: unknown): boolean {
    return other instanceof Gradient && this[INNER].equals(other[INNER]);
  }

  clone(): Gradient {
    return new Gradient(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A fill style: no paint, a solid colour, a reference to a defined raster
 * or hatch pattern, or a gradient.
 *
 * `kind` is `"none"`, `"solid"`, `"pattern"` (the Rust `PatternRef`),
 * `"hatch"` (the Rust `HatchRef`) or `"gradient"`. The payload fields are
 * attributes of the matching kind; reading a field the kind does not carry
 * throws an {@link EikogramError}.
 */
export class FillStyle {
  readonly [INNER]: Wasm.FillStyle;

  private constructor(inner: Wasm.FillStyle) {
    this[INNER] = inner;
  }

  /** No paint. */
  static none(): FillStyle {
    return fromWasm(FillStyle, wasm().FillStyle.none());
  }

  /** A solid colour fill. */
  static solid(color: Color): FillStyle {
    return fromWasm(FillStyle, wasm().FillStyle.solid(color[INNER]));
  }

  /** A fill through the raster pattern definition `id`. */
  static patternRef(id: string): FillStyle {
    return fromWasm(FillStyle, wasm().FillStyle.patternRef(id));
  }

  /** A fill through the hatch pattern definition `id`. */
  static hatchRef(id: string): FillStyle {
    return fromWasm(FillStyle, wasm().FillStyle.hatchRef(id));
  }

  /** A linear or radial gradient fill (the Rust `FillStyle::Gradient`). */
  static fromGradient(gradient: Gradient): FillStyle {
    return fromWasm(FillStyle, wasm().FillStyle.fromGradient(gradient[INNER]));
  }

  /** The style kind. */
  get kind(): FillKind {
    return this[INNER].kind as FillKind;
  }

  /** The colour of a `"solid"` fill. */
  get color(): Color {
    return fromWasm(Color, call(() => this[INNER].color));
  }

  /** The pattern definition id of a `"pattern"` or `"hatch"` fill. */
  get id(): string {
    return call(() => this[INNER].id);
  }

  /** The gradient of a `"gradient"` fill. */
  get gradient(): Gradient {
    return fromWasm(Gradient, call(() => this[INNER].gradient));
  }

  equals(other: unknown): boolean {
    return other instanceof FillStyle && this[INNER].equals(other[INNER]);
  }

  clone(): FillStyle {
    return new FillStyle(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A fill: the paint style plus its opacity. The opacity multiplies the
 * style's own alpha; `1.0` is fully opaque, the default.
 */
export class Fill {
  readonly [INNER]: Wasm.Fill;

  constructor(style: FillStyle, opacity = 1.0) {
    this[INNER] = new (wasm().Fill)(style[INNER], opacity);
  }

  /** The unfilled fill. */
  static none(): Fill {
    return fromWasm(Fill, wasm().Fill.none());
  }

  /** A solid colour fill. */
  static solid(color: Color): Fill {
    return fromWasm(Fill, wasm().Fill.solid(color[INNER]));
  }

  /** A gradient fill (the Rust `Fill::gradient`). */
  static fromGradient(gradient: Gradient): Fill {
    return fromWasm(Fill, wasm().Fill.fromGradient(gradient[INNER]));
  }

  /** The fill with the given opacity; returns a new `Fill`. */
  withOpacity(opacity: number): Fill {
    return fromWasm(Fill, this[INNER].withOpacity(opacity));
  }

  /** The fill style. */
  get style(): FillStyle {
    return fromWasm(FillStyle, this[INNER].style);
  }

  /** The fill style kind. */
  get kind(): FillKind {
    return this[INNER].kind as FillKind;
  }

  /** The colour of a `"solid"` fill. */
  get color(): Color {
    return fromWasm(Color, call(() => this[INNER].color));
  }

  /** The pattern definition id of a `"pattern"` or `"hatch"` fill. */
  get id(): string {
    return call(() => this[INNER].id);
  }

  /** The gradient of a `"gradient"` fill. */
  get gradient(): Gradient {
    return fromWasm(Gradient, call(() => this[INNER].gradient));
  }

  /** The fill opacity (`0.0..=1.0`). */
  get opacity(): number {
    return this[INNER].opacity;
  }

  equals(other: unknown): boolean {
    return other instanceof Fill && this[INNER].equals(other[INNER]);
  }

  clone(): Fill {
    return new Fill(this.style, this.opacity);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A resolved stroke width.
 *
 * `kind` is `"one_pixel"`, `"one_legacy"`, `"scaled"`, `"count"` or
 * `"zero"`; `value` is the width of a `"scaled"` or `"count"` width.
 */
export class Width {
  readonly [INNER]: Wasm.Width;

  private constructor(inner: Wasm.Width) {
    this[INNER] = inner;
  }

  /** The literal one-pixel width. */
  static onePixel(): Width {
    return fromWasm(Width, wasm().Width.onePixel());
  }

  /** The legacy numeric one form. */
  static oneLegacy(): Width {
    return fromWasm(Width, wasm().Width.oneLegacy());
  }

  /** A scaled width in output units. */
  static scaled(value: number): Width {
    return fromWasm(Width, wasm().Width.scaled(value));
  }

  /** A raw count width (an unscaled integer). */
  static count(value: number): Width {
    return fromWasm(Width, call(() => wasm().Width.count(value)));
  }

  /** The zero width. */
  static zero(): Width {
    return fromWasm(Width, wasm().Width.zero());
  }

  /** The width form. */
  get kind(): WidthKind {
    return this[INNER].kind as WidthKind;
  }

  /** The width value of a `"scaled"` or `"count"` width. */
  get value(): number {
    return call(() => this[INNER].value);
  }

  equals(other: unknown): boolean {
    return other instanceof Width && this[INNER].equals(other[INNER]);
  }

  clone(): Width {
    return new Width(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options for {@link Stroke.solid}. */
export interface StrokeOptions {
  /** The dash pattern in output units. */
  dash?: readonly number[];
  /** The line cap. */
  cap?: LineCap;
  /** The line join; `"miter"` requires `miterLimit`. */
  join?: LineJoin;
  /** The miter limit; only applies to `join: "miter"`. */
  miterLimit?: number;
  /** The stroke opacity (`0.0..=1.0`, default `1.0`). */
  opacity?: number;
}

/**
 * A stroke, resolved by the producing transformer.
 *
 * `kind` is `"solid"`, `"none_with_zero_width"` or `"from_fill"`. The
 * `solid` variant carries `color`, `width`, `dash`, `cap`, `join`,
 * `miterLimit` and `opacity`; `from_fill` carries `color`. Other kinds
 * throw an {@link EikogramError} for a field they do not carry.
 */
export class Stroke {
  readonly [INNER]: Wasm.Stroke;

  private constructor(inner: Wasm.Stroke) {
    this[INNER] = inner;
  }

  /**
   * A painted stroke. `join: "miter"` requires `miterLimit`; `miterLimit`
   * only applies to a miter join.
   */
  static solid(color: Color, width: Width, options: StrokeOptions = {}): Stroke {
    const dash = options.dash === undefined ? undefined : Array.from(options.dash);
    return fromWasm(
      Stroke,
      call(() =>
        wasm().Stroke.solid(
          color[INNER],
          width[INNER],
          dash,
          options.cap,
          options.join,
          options.miterLimit,
          options.opacity ?? 1.0,
        ),
      ),
    );
  }

  /** Stroke suppressed with a zero width (the doubly-unpainted quirk). */
  static noneWithZeroWidth(): Stroke {
    return fromWasm(Stroke, wasm().Stroke.noneWithZeroWidth());
  }

  /** The unpainted-pen quirk: the stroke falls back to the fill colour at the one-pixel form. */
  static fromFill(color: Color): Stroke {
    return fromWasm(Stroke, wasm().Stroke.fromFill(color[INNER]));
  }

  /** The stroke kind. */
  get kind(): StrokeKind {
    return this[INNER].kind as StrokeKind;
  }

  /** The stroke colour. */
  get color(): Color {
    return fromWasm(Color, call(() => this[INNER].color));
  }

  /** The resolved width of a `solid` stroke. */
  get width(): Width {
    return fromWasm(Width, call(() => this[INNER].width));
  }

  /** The dash pattern (in output units) of a `solid` stroke, or `undefined`. */
  get dash(): number[] | undefined {
    const dash = call(() => this[INNER].dash);
    return dash === undefined ? undefined : Array.from(dash);
  }

  /** The line cap of a `solid` stroke, or `undefined`. */
  get cap(): LineCap | undefined {
    return call(() => this[INNER].cap) as LineCap | undefined;
  }

  /** The line join of a `solid` stroke, or `undefined`. */
  get join(): LineJoin | undefined {
    return call(() => this[INNER].join) as LineJoin | undefined;
  }

  /** The miter limit of a `solid` stroke whose join is `"miter"`, or `undefined`. */
  get miterLimit(): number | undefined {
    return call(() => this[INNER].miterLimit);
  }

  /** The stroke opacity (`0.0..=1.0`) of a `solid` stroke. */
  get opacity(): number {
    return call(() => this[INNER].opacity);
  }

  equals(other: unknown): boolean {
    return other instanceof Stroke && this[INNER].equals(other[INNER]);
  }

  clone(): Stroke {
    return new Stroke(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options for {@link PathPaint}. */
export interface PathPaintOptions {
  /** The fill, if any. */
  fill?: Fill;
  /** The stroke, if any. */
  stroke?: Stroke;
  /** The clip definition id the paint references, if any. */
  clip?: number;
  /** Whether the stroke fell back to the fill colour at the one-pixel width. */
  strokeFromFill?: boolean;
  /** The run's overall opacity (`0.0..=1.0`, default `1.0`). */
  opacity?: number;
}

/**
 * The paint attached to a drawn shape: fill, stroke, an optional clip
 * reference (a `DefineClip` id), the stroke-from-fill quirk flag, and the
 * run's overall opacity.
 */
export class PathPaint {
  readonly [INNER]: Wasm.PathPaint;

  constructor(options: PathPaintOptions = {}) {
    this[INNER] = new (wasm().PathPaint)(
      options.fill === undefined ? undefined : options.fill[INNER].clone(),
      options.stroke === undefined ? undefined : options.stroke[INNER].clone(),
      options.clip,
      options.strokeFromFill ?? false,
      options.opacity ?? 1.0,
    );
  }

  /** The fill, if any. */
  get fill(): Fill | undefined {
    const fill = this[INNER].fill;
    return fill === undefined ? undefined : fromWasm(Fill, fill);
  }

  /** The stroke, if any. */
  get stroke(): Stroke | undefined {
    const stroke = this[INNER].stroke;
    return stroke === undefined ? undefined : fromWasm(Stroke, stroke);
  }

  /** The clip definition id the paint references, if any. */
  get clip(): number | undefined {
    return this[INNER].clip;
  }

  /** Whether the stroke fell back to the fill colour at the one-pixel width. */
  get strokeFromFill(): boolean {
    return this[INNER].strokeFromFill;
  }

  /** The run's overall opacity (`0.0..=1.0`). */
  get opacity(): number {
    return this[INNER].opacity;
  }

  equals(other: unknown): boolean {
    return other instanceof PathPaint && this[INNER].equals(other[INNER]);
  }

  clone(): PathPaint {
    return new PathPaint({
      fill: this.fill,
      stroke: this.stroke,
      clip: this.clip,
      strokeFromFill: this.strokeFromFill,
      opacity: this.opacity,
    });
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * How a drawn shape's paint attaches to its geometry: one value per
 * authoring family.
 */
export class Arrangement {
  readonly [INNER]: Wasm.Arrangement;

  private constructor(inner: Wasm.Arrangement) {
    this[INNER] = inner;
  }

  /** A closed region painted stroke-first. */
  static regionStrokeFirst(): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.regionStrokeFirst());
  }

  /** A closed region painted fill-first. */
  static regionFillFirst(): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.regionFillFirst());
  }

  /** An open contour painted stroke-only, with an explicit unfilled fallback. */
  static contourOpen(leadingFillSpace = false): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.contourOpen(leadingFillSpace));
  }

  /** A deferred path painted at its closing action. */
  static deferredPath(): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.deferredPath());
  }

  /** A closed form painted stroke-then-fill with the wide tag close. */
  static formClosed(): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.formClosed());
  }

  /** The attribute-map family. */
  static attrMap(): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.attrMap());
  }

  /** A solid-filled rectangle expressed as a path. */
  static solidRectFill(): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.solidRectFill());
  }

  /** The bare shape emission. */
  static bareShape(): Arrangement {
    return fromWasm(Arrangement, wasm().Arrangement.bareShape());
  }

  /** The authoring family kind. */
  get kind(): ArrangementKind {
    return this[INNER].kind as ArrangementKind;
  }

  /** The leading-fill-space flag of a `contour_open` arrangement. */
  get leadingFillSpace(): boolean {
    return call(() => this[INNER].leadingFillSpace);
  }

  equals(other: unknown): boolean {
    return other instanceof Arrangement && this[INNER].equals(other[INNER]);
  }

  clone(): Arrangement {
    return new Arrangement(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** The resolved device pen: style bits, width and colour. */
export class DevicePen {
  readonly [INNER]: Wasm.DevicePen;

  constructor(style: number, width: DevicePoint, color: Color) {
    this[INNER] = call(() => new (wasm().DevicePen)(style, width[INNER], color[INNER]));
  }

  /** The pen style bits. */
  get style(): number {
    return this[INNER].style;
  }

  /** The pen width in device units. */
  get width(): DevicePoint {
    return fromWasm(DevicePoint, this[INNER].width);
  }

  /** The pen colour. */
  get color(): Color {
    return fromWasm(Color, this[INNER].color);
  }

  equals(other: unknown): boolean {
    return other instanceof DevicePen && this[INNER].equals(other[INNER]);
  }

  clone(): DevicePen {
    return new DevicePen(this.style, this.width, this.color);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** The resolved device brush: a solid colour or a raster pattern reference. */
export class DeviceBrush {
  readonly [INNER]: Wasm.DeviceBrush;

  private constructor(inner: Wasm.DeviceBrush) {
    this[INNER] = inner;
  }

  /** A solid (or null) colour brush. */
  static solid(style: number, color: Color): DeviceBrush {
    return fromWasm(DeviceBrush, call(() => wasm().DeviceBrush.solid(style, color[INNER])));
  }

  /** A reference to the raster pattern definition `id`. */
  static pattern(id: string): DeviceBrush {
    return fromWasm(DeviceBrush, wasm().DeviceBrush.pattern(id));
  }

  /** `"solid"` or `"pattern"`. */
  get kind(): DeviceBrushKind {
    return this[INNER].kind as DeviceBrushKind;
  }

  /** The style bits of a `solid` brush. */
  get style(): number {
    return call(() => this[INNER].style);
  }

  /** The colour of a `solid` brush. */
  get color(): Color {
    return fromWasm(Color, call(() => this[INNER].color));
  }

  /** The pattern definition id of a `pattern` brush. */
  get id(): string {
    return call(() => this[INNER].id);
  }

  equals(other: unknown): boolean {
    return other instanceof DeviceBrush && this[INNER].equals(other[INNER]);
  }

  clone(): DeviceBrush {
    return new DeviceBrush(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options for {@link DevicePaint}. */
export interface DevicePaintOptions {
  /** The resolved pen, if any. */
  pen?: DevicePen;
  /** The resolved brush, if any. */
  brush?: DeviceBrush;
  /** The miter limit the run sets, if any. */
  miterLimit?: number;
}

/** The resolved device paint a drawn run selects. */
export class DevicePaint {
  readonly [INNER]: Wasm.DevicePaint;

  constructor(options: DevicePaintOptions = {}) {
    this[INNER] = new (wasm().DevicePaint)(
      options.pen === undefined ? undefined : options.pen[INNER].clone(),
      options.brush === undefined ? undefined : options.brush[INNER].clone(),
      options.miterLimit,
    );
  }

  /** The resolved pen, if any. */
  get pen(): DevicePen | undefined {
    const pen = this[INNER].pen;
    return pen === undefined ? undefined : fromWasm(DevicePen, pen);
  }

  /** The resolved brush, if any. */
  get brush(): DeviceBrush | undefined {
    const brush = this[INNER].brush;
    return brush === undefined ? undefined : fromWasm(DeviceBrush, brush);
  }

  /** The miter limit the run sets, if any. */
  get miterLimit(): number | undefined {
    return this[INNER].miterLimit;
  }

  equals(other: unknown): boolean {
    return other instanceof DevicePaint && this[INNER].equals(other[INNER]);
  }

  clone(): DevicePaint {
    return new DevicePaint({ pen: this.pen, brush: this.brush, miterLimit: this.miterLimit });
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** The preamble anchor: a translate applied to all content. */
export class Preamble {
  readonly [INNER]: Wasm.Preamble;

  constructor(tx = 0.0, ty = 0.0) {
    this[INNER] = new (wasm().Preamble)(tx, ty);
  }

  /** The x translation applied to all content. */
  get tx(): number {
    return this[INNER].tx;
  }

  /** The y translation applied to all content. */
  get ty(): number {
    return this[INNER].ty;
  }

  equals(other: unknown): boolean {
    return other instanceof Preamble && this[INNER].equals(other[INNER]);
  }

  clone(): Preamble {
    return new Preamble(this.tx, this.ty);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options for {@link Canvas}. */
export interface CanvasOptions {
  /** The preamble anchor applied to all content (default `Preamble(0, 0)`). */
  preamble?: Preamble;
  /** Whether the canvas's y-range was sign-degenerate and repaired. */
  degenerateYRepair?: boolean;
  /** Whether the canvas namespace is also declared under its alias. */
  aliasNamespace?: boolean;
  /** The integer device-units-per-canvas-unit mapping (default `1`). */
  scale?: number;
}

/**
 * The drawing canvas: output dimensions (y-down document pixels) and the
 * preamble anchor applied to all content.
 */
export class Canvas {
  readonly [INNER]: Wasm.Canvas;

  constructor(width: number, height: number, options: CanvasOptions = {}) {
    this[INNER] = call(
      () =>
        new (wasm().Canvas)(
          width,
          height,
          (options.preamble ?? new Preamble())[INNER],
          options.degenerateYRepair ?? false,
          options.aliasNamespace ?? false,
          options.scale ?? 1,
        ),
    );
  }

  /** The canvas width in output units. */
  get width(): number {
    return this[INNER].width;
  }

  /** The canvas height in output units. */
  get height(): number {
    return this[INNER].height;
  }

  /** The preamble anchor applied to all content. */
  get preamble(): Preamble {
    return fromWasm(Preamble, this[INNER].preamble);
  }

  /** Whether the canvas's y-range was sign-degenerate and repaired. */
  get degenerateYRepair(): boolean {
    return this[INNER].degenerateYRepair;
  }

  /** Whether the canvas namespace is also declared under its alias. */
  get aliasNamespace(): boolean {
    return this[INNER].aliasNamespace;
  }

  /** The integer device-units-per-canvas-unit mapping (1 maps coordinates directly). */
  get scale(): number {
    return this[INNER].scale;
  }

  equals(other: unknown): boolean {
    return other instanceof Canvas && this[INNER].equals(other[INNER]);
  }

  clone(): Canvas {
    return new Canvas(this.width, this.height, {
      preamble: this.preamble,
      degenerateYRepair: this.degenerateYRepair,
      aliasNamespace: this.aliasNamespace,
      scale: this.scale,
    });
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** A device-space point (resolved record coordinates). */
export class DevicePoint {
  readonly [INNER]: Wasm.DevicePoint;

  constructor(x: number, y: number) {
    this[INNER] = call(() => new (wasm().DevicePoint)(x, y));
  }

  get x(): number {
    return this[INNER].x;
  }

  get y(): number {
    return this[INNER].y;
  }

  equals(other: unknown): boolean {
    return other instanceof DevicePoint && this[INNER].equals(other[INNER]);
  }

  clone(): DevicePoint {
    return new DevicePoint(this.x, this.y);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** A device-space rectangle (resolved record coordinates). */
export class DeviceRect {
  readonly [INNER]: Wasm.DeviceRect;

  constructor(left: number, top: number, right: number, bottom: number) {
    this[INNER] = call(() => new (wasm().DeviceRect)(left, top, right, bottom));
  }

  get left(): number {
    return this[INNER].left;
  }

  get top(): number {
    return this[INNER].top;
  }

  get right(): number {
    return this[INNER].right;
  }

  get bottom(): number {
    return this[INNER].bottom;
  }

  equals(other: unknown): boolean {
    return other instanceof DeviceRect && this[INNER].equals(other[INNER]);
  }

  clone(): DeviceRect {
    return new DeviceRect(this.left, this.top, this.right, this.bottom);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * The clip shape: bounds (emitted as the four-corner contour) or carried
 * path geometry.
 *
 * `kind` is `"bounds"` or `"path"`; `geometry` is the carried path
 * geometry in both cases.
 */
export class ClipShape {
  readonly [INNER]: Wasm.ClipShape;

  private constructor(inner: Wasm.ClipShape) {
    this[INNER] = inner;
  }

  /** A clip shape from its bounds geometry. */
  static bounds(geometry: PathGeometry): ClipShape {
    return fromWasm(ClipShape, wasm().ClipShape.bounds(geometry[INNER]));
  }

  /** A clip shape from carried path geometry. */
  static path(geometry: PathGeometry): ClipShape {
    return fromWasm(ClipShape, wasm().ClipShape.path(geometry[INNER]));
  }

  /** The clip shape kind: `"bounds"` or `"path"`. */
  get kind(): ClipShapeKind {
    return this[INNER].kind as ClipShapeKind;
  }

  /** The clip's path geometry. */
  get geometry(): PathGeometry {
    return fromWasm(PathGeometry, this[INNER].geometry);
  }

  equals(other: unknown): boolean {
    return other instanceof ClipShape && this[INNER].equals(other[INNER]);
  }

  clone(): ClipShape {
    return new ClipShape(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** A clip definition: an id plus the clip shape. */
export class ClipDef {
  readonly [INNER]: Wasm.ClipDef;

  constructor(id: number, shape: ClipShape) {
    this[INNER] = call(() => new (wasm().ClipDef)(id, shape[INNER]));
  }

  get id(): number {
    return this[INNER].id;
  }

  /** The clip shape. */
  get shape(): ClipShape {
    return fromWasm(ClipShape, this[INNER].shape);
  }

  /** The clip shape kind: `"bounds"` or `"path"`. */
  get kind(): ClipShapeKind {
    return this[INNER].kind as ClipShapeKind;
  }

  /** The clip's path geometry. */
  get geometry(): PathGeometry {
    return fromWasm(PathGeometry, this[INNER].geometry);
  }

  equals(other: unknown): boolean {
    return other instanceof ClipDef && this[INNER].equals(other[INNER]);
  }

  clone(): ClipDef {
    return new ClipDef(this.id, this.shape);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * An embedded raster payload: opaque bytes plus their format.
 *
 * `format` is `"png"` or `"jpeg"`; `zeroPadded` is carried only by JPEG
 * (whether the payload was zero-padded to a triple boundary). Reading
 * `zeroPadded` on a PNG raster throws an {@link EikogramError}.
 */
export class Raster {
  readonly [INNER]: Wasm.Raster;

  constructor(format: RasterFormat, payload: Uint8Array | readonly number[], zeroPadded = false) {
    this[INNER] = call(() => new (wasm().Raster)(format, bytes(payload), zeroPadded));
  }

  /** A PNG raster payload. */
  static png(payload: Uint8Array | readonly number[]): Raster {
    return fromWasm(Raster, wasm().Raster.png(bytes(payload)));
  }

  /** A JPEG raster payload. */
  static jpeg(payload: Uint8Array | readonly number[], zeroPadded = false): Raster {
    return fromWasm(Raster, wasm().Raster.jpeg(bytes(payload), zeroPadded));
  }

  /** The payload format: `"png"` or `"jpeg"`. */
  get format(): RasterFormat {
    return this[INNER].format as RasterFormat;
  }

  /** Whether a JPEG payload was zero-padded to a triple boundary. */
  get zeroPadded(): boolean {
    return call(() => this[INNER].zeroPadded);
  }

  /** The payload bytes. */
  get payload(): Uint8Array {
    return this[INNER].payload;
  }

  equals(other: unknown): boolean {
    return other instanceof Raster && this[INNER].equals(other[INNER]);
  }

  clone(): Raster {
    return new Raster(this.format, this.payload, this.format === "jpeg" ? this.zeroPadded : false);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A raster pattern definition: an embedded image plus the pattern wrapper
 * that fills reference it. Width/height are the image's pixel dimensions.
 */
export class RasterPatternDef {
  readonly [INNER]: Wasm.RasterPatternDef;

  constructor(id: number, raster: Raster, width: number, height: number) {
    this[INNER] = call(() => new (wasm().RasterPatternDef)(id, raster[INNER], width, height));
  }

  get id(): number {
    return this[INNER].id;
  }

  get raster(): Raster {
    return fromWasm(Raster, this[INNER].raster);
  }

  get width(): number {
    return this[INNER].width;
  }

  get height(): number {
    return this[INNER].height;
  }

  equals(other: unknown): boolean {
    return other instanceof RasterPatternDef && this[INNER].equals(other[INNER]);
  }

  clone(): RasterPatternDef {
    return new RasterPatternDef(this.id, this.raster, this.width, this.height);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A hatch pattern definition: the tile geometry drawn in the hatch colour
 * over an optional background.
 */
export class HatchPatternDef {
  readonly [INNER]: Wasm.HatchPatternDef;

  constructor(id: string, style: HatchStyle, foreground: Color, background?: Color) {
    this[INNER] = call(
      () =>
        new (wasm().HatchPatternDef)(
          id,
          style,
          foreground[INNER],
          background === undefined ? undefined : background[INNER].clone(),
        ),
    );
  }

  get id(): string {
    return this[INNER].id;
  }

  /** The cross-hatch family. */
  get style(): HatchStyle {
    return this[INNER].style as HatchStyle;
  }

  get foreground(): Color {
    return fromWasm(Color, this[INNER].foreground);
  }

  get background(): Color | undefined {
    const background = this[INNER].background;
    return background === undefined ? undefined : fromWasm(Color, background);
  }

  equals(other: unknown): boolean {
    return other instanceof HatchPatternDef && this[INNER].equals(other[INNER]);
  }

  clone(): HatchPatternDef {
    return new HatchPatternDef(this.id, this.style, this.foreground, this.background);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** The provenance rectangle: attribute values in carried textual form. */
export class BareRect {
  readonly [INNER]: Wasm.BareRect;

  constructor(x: string, y: string, width: string, height: string, fill: string) {
    this[INNER] = new (wasm().BareRect)(x, y, width, height, fill);
  }

  get x(): string {
    return this[INNER].x;
  }

  get y(): string {
    return this[INNER].y;
  }

  get width(): string {
    return this[INNER].width;
  }

  get height(): string {
    return this[INNER].height;
  }

  get fill(): string {
    return this[INNER].fill;
  }

  equals(other: unknown): boolean {
    return other instanceof BareRect && this[INNER].equals(other[INNER]);
  }

  clone(): BareRect {
    return new BareRect(this.x, this.y, this.width, this.height, this.fill);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A drawn run's carried provenance payload.
 *
 * `kind` is `"rect_text"`, `"stroke_color"` or `"jpeg"`. `rect` belongs
 * to `"rect_text"` and `color` to `"stroke_color"`; reading a field the
 * kind does not carry throws an {@link EikogramError}.
 */
export class Provenance {
  readonly [INNER]: Wasm.Provenance;

  private constructor(inner: Wasm.Provenance) {
    this[INNER] = inner;
  }

  /** A rectangle's textual attribute values plus its reference hex fill. */
  static rectText(rect: BareRect): Provenance {
    return fromWasm(Provenance, wasm().Provenance.rectText(rect[INNER]));
  }

  /** A stroke's resolved colour. */
  static strokeColor(color: Color): Provenance {
    return fromWasm(Provenance, wasm().Provenance.strokeColor(color[INNER]));
  }

  /** A JPEG media payload. */
  static jpeg(): Provenance {
    return fromWasm(Provenance, wasm().Provenance.jpeg());
  }

  /** `"rect_text"`, `"stroke_color"` or `"jpeg"`. */
  get kind(): ProvenanceKind {
    return this[INNER].kind as ProvenanceKind;
  }

  /** The rect of a `rect_text` provenance. */
  get rect(): BareRect {
    return fromWasm(BareRect, call(() => this[INNER].rect));
  }

  /** The colour of a `stroke_color` provenance. */
  get color(): Color {
    return fromWasm(Color, call(() => this[INNER].color));
  }

  equals(other: unknown): boolean {
    return other instanceof Provenance && this[INNER].equals(other[INNER]);
  }

  clone(): Provenance {
    return new Provenance(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * The geometry of a drawn shape in output space.
 *
 * The Rust `ShapeKind` is flattened into this class: `kind` is `"rect"`,
 * `"rounded_rect"` or `"ellipse"`; the geometry fields are attributes of
 * the matching kind and reading a field the kind does not carry throws an
 * {@link EikogramError}.
 */
export class ShapeDraw {
  readonly [INNER]: Wasm.ShapeDraw;

  private constructor(inner: Wasm.ShapeDraw) {
    this[INNER] = inner;
  }

  /** A rectangle. */
  static rect(x: number, y: number, width: number, height: number): ShapeDraw {
    return fromWasm(ShapeDraw, wasm().ShapeDraw.rect(x, y, width, height));
  }

  /** A rounded rectangle with corner radii `rx` and `ry`. */
  static roundedRect(
    x: number,
    y: number,
    width: number,
    height: number,
    rx: number,
    ry: number,
  ): ShapeDraw {
    return fromWasm(ShapeDraw, wasm().ShapeDraw.roundedRect(x, y, width, height, rx, ry));
  }

  /** An ellipse centred on `(cx, cy)` with extents `rx` and `ry`. */
  static ellipse(cx: number, cy: number, rx: number, ry: number): ShapeDraw {
    return fromWasm(ShapeDraw, wasm().ShapeDraw.ellipse(cx, cy, rx, ry));
  }

  /** The shape kind. */
  get kind(): ShapeKind {
    return this[INNER].kind as ShapeKind;
  }

  /** x of `rect` and `rounded_rect`. */
  get x(): number {
    return call(() => this[INNER].x);
  }

  /** y of `rect` and `rounded_rect`. */
  get y(): number {
    return call(() => this[INNER].y);
  }

  /** width of `rect` and `rounded_rect`. */
  get width(): number {
    return call(() => this[INNER].width);
  }

  /** height of `rect` and `rounded_rect`. */
  get height(): number {
    return call(() => this[INNER].height);
  }

  /** rx of `rounded_rect` and `ellipse`. */
  get rx(): number {
    return call(() => this[INNER].rx);
  }

  /** ry of `rounded_rect` and `ellipse`. */
  get ry(): number {
    return call(() => this[INNER].ry);
  }

  /** cx of `ellipse`. */
  get cx(): number {
    return call(() => this[INNER].cx);
  }

  /** cy of `ellipse`. */
  get cy(): number {
    return call(() => this[INNER].cy);
  }

  equals(other: unknown): boolean {
    return other instanceof ShapeDraw && this[INNER].equals(other[INNER]);
  }

  clone(): ShapeDraw {
    return new ShapeDraw(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * Path geometry plus its authoring arrangement and, when resolved, the
 * drawing program the geometry expresses.
 */
export class PathDraw {
  readonly [INNER]: Wasm.PathDraw;

  constructor(geometry: PathGeometry, program?: PathProgram) {
    this[INNER] = new (wasm().PathDraw)(
      geometry[INNER],
      program === undefined ? undefined : program[INNER].clone(),
    );
  }

  get geometry(): PathGeometry {
    return fromWasm(PathGeometry, this[INNER].geometry);
  }

  get program(): PathProgram | undefined {
    const program = this[INNER].program;
    return program === undefined ? undefined : fromWasm(PathProgram, program);
  }

  equals(other: unknown): boolean {
    return other instanceof PathDraw && this[INNER].equals(other[INNER]);
  }

  clone(): PathDraw {
    return new PathDraw(this.geometry, this.program);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options for {@link PathProgram.figure}. */
export interface FigureOptions {
  /** Whether the figure is left unpainted (default `false`). */
  pending?: boolean;
  /** Whether the contours are carried as one multi-contour region (default `false`). */
  closedRegions?: boolean;
}

/**
 * The drawing program a resolved path run expresses: one value per
 * distinct record sequence a lowering emits.
 *
 * `kind` is `"polygon"`, `"polyline"`, `"curves_per_contour"`,
 * `"line_from_current"`, `"curve_from_current"`, `"multi_contour"`,
 * `"figure"`, `"segments"`, `"blit"`, `"poly_bezier"` or `"circular"`.
 * The payload fields are attributes of the matching kind; reading a field
 * the kind does not carry throws an {@link EikogramError}.
 */
export class PathProgram {
  readonly [INNER]: Wasm.PathProgram;

  private constructor(inner: Wasm.PathProgram) {
    this[INNER] = inner;
  }

  /** One closed contour region. */
  static polygon(): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.polygon());
  }

  /** One open contour run. */
  static polyline(): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.polyline());
  }

  /** Cubic contours, each drawn after an explicit current-position move. */
  static curvesPerContour(): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.curvesPerContour());
  }

  /** A line run continued from the carried current position. */
  static lineFromCurrent(): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.lineFromCurrent());
  }

  /** A cubic run continued from the carried current position. */
  static curveFromCurrent(): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.curveFromCurrent());
  }

  /** A multi-contour region run. */
  static multiContour(closed: boolean): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.multiContour(closed));
  }

  /** A deferred figure set painted by a closing action. */
  static figure(paint: FigurePaint, options: FigureOptions = {}): PathProgram {
    return fromWasm(
      PathProgram,
      call(() =>
        wasm().PathProgram.figure(paint, options.pending ?? false, options.closedRegions ?? false),
      ),
    );
  }

  /** Absolute segments, each from its own move. */
  static segments(): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.segments());
  }

  /** A solid rectangle painted directly. */
  static blit(extent: DevicePoint): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.blit(extent[INNER]));
  }

  /** Cubic contours in one poly-cubic record, after an optional move. */
  static polyBezier(prefix?: DevicePoint): PathProgram {
    return fromWasm(
      PathProgram,
      wasm().PathProgram.polyBezier(prefix === undefined ? undefined : prefix[INNER].clone()),
    );
  }

  /** A native circular arc form, fully resolved in device units. */
  static circular(arcForm: ArcForm): PathProgram {
    return fromWasm(PathProgram, wasm().PathProgram.circular(arcForm[INNER]));
  }

  /** The program kind. */
  get kind(): PathProgramKind {
    return this[INNER].kind as PathProgramKind;
  }

  /** The closed flag of a `multi_contour` program. */
  get closed(): boolean {
    return call(() => this[INNER].closed);
  }

  /** The closing painting action of a `figure` program. */
  get paint(): FigurePaint {
    return call(() => this[INNER].paint) as FigurePaint;
  }

  /** Whether a `figure` program leaves its figure unpainted. */
  get pending(): boolean {
    return call(() => this[INNER].pending);
  }

  /** Whether a `figure` program carries its contours as one multi-contour region. */
  get closedRegions(): boolean {
    return call(() => this[INNER].closedRegions);
  }

  /** The blit extent of a `blit` program. */
  get extent(): DevicePoint {
    return fromWasm(DevicePoint, call(() => this[INNER].extent));
  }

  /** The optional current-position prefix of a `poly_bezier` program. */
  get prefix(): DevicePoint | undefined {
    const prefix = call(() => this[INNER].prefix);
    return prefix === undefined ? undefined : fromWasm(DevicePoint, prefix);
  }

  /** The arc form of a `circular` program. */
  get arcForm(): ArcForm {
    return fromWasm(ArcForm, call(() => this[INNER].arcForm));
  }

  equals(other: unknown): boolean {
    return other instanceof PathProgram && this[INNER].equals(other[INNER]);
  }

  clone(): PathProgram {
    return new PathProgram(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** A native circular arc form, resolved in device units. */
export class ArcForm {
  readonly [INNER]: Wasm.ArcForm;

  constructor(
    kind: ArcKind,
    clockwise: boolean,
    prefix: DevicePoint,
    finish: DevicePoint,
    arcBox: DeviceRect,
    start: DevicePoint,
    end: DevicePoint,
  ) {
    this[INNER] = call(
      () =>
        new (wasm().ArcForm)(
          kind,
          clockwise,
          prefix[INNER],
          finish[INNER],
          arcBox[INNER],
          start[INNER],
          end[INNER],
        ),
    );
  }

  /** The arc family: `"arc"`, `"chord"` or `"pie"`. */
  get kind(): ArcKind {
    return this[INNER].kind as ArcKind;
  }

  /** Whether the sweep runs clockwise. */
  get clockwise(): boolean {
    return this[INNER].clockwise;
  }

  get prefix(): DevicePoint {
    return fromWasm(DevicePoint, this[INNER].prefix);
  }

  get finish(): DevicePoint {
    return fromWasm(DevicePoint, this[INNER].finish);
  }

  get arcBox(): DeviceRect {
    return fromWasm(DeviceRect, this[INNER].arcBox);
  }

  get start(): DevicePoint {
    return fromWasm(DevicePoint, this[INNER].start);
  }

  get end(): DevicePoint {
    return fromWasm(DevicePoint, this[INNER].end);
  }

  equals(other: unknown): boolean {
    return other instanceof ArcForm && this[INNER].equals(other[INNER]);
  }

  clone(): ArcForm {
    return new ArcForm(
      this.kind,
      this.clockwise,
      this.prefix,
      this.finish,
      this.arcBox,
      this.start,
      this.end,
    );
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A placed embedded image: the raster payload plus its resolved placement.
 *
 * The Rust `ImageArrangement` is flattened into this class: `kind` is
 * `"calibrated"`, `"placed"`, `"body_bounds"` or `"device"`. The placement
 * fields are attributes of the matching kind; reading a field the kind
 * does not carry throws an {@link EikogramError}.
 */
export class ImageDraw {
  readonly [INNER]: Wasm.ImageDraw;

  private constructor(inner: Wasm.ImageDraw) {
    this[INNER] = inner;
  }

  /** The calibrated family: width, height, x, y in mapped output units. */
  static calibrated(
    raster: Raster,
    width: number,
    height: number,
    x: number,
    y: number,
  ): ImageDraw {
    return fromWasm(ImageDraw, wasm().ImageDraw.calibrated(raster[INNER], width, height, x, y));
  }

  /** The placed family: x, y, width, height as authored floats. */
  static placed(
    raster: Raster,
    x: number,
    y: number,
    width: number,
    height: number,
  ): ImageDraw {
    return fromWasm(ImageDraw, wasm().ImageDraw.placed(raster[INNER], x, y, width, height));
  }

  /** The region-bounds family: integer x/width/height, float y. */
  static bodyBounds(
    raster: Raster,
    x: number,
    y: number,
    width: number,
    height: number,
  ): ImageDraw {
    return fromWasm(
      ImageDraw,
      call(() => wasm().ImageDraw.bodyBounds(raster[INNER], x, y, width, height)),
    );
  }

  /** The device-resolved family: source rectangle, destination point and extent. */
  static device(
    raster: Raster,
    bounds: DeviceRect,
    destination: DevicePoint,
    extent: DevicePoint,
  ): ImageDraw {
    return fromWasm(
      ImageDraw,
      wasm().ImageDraw.device(raster[INNER], bounds[INNER], destination[INNER], extent[INNER]),
    );
  }

  /** The image placement family. */
  get kind(): ImageArrangementKind {
    return this[INNER].kind as ImageArrangementKind;
  }

  /** The raster payload and format. */
  get raster(): Raster {
    return fromWasm(Raster, this[INNER].raster);
  }

  /** x of `calibrated`, `placed` and `body_bounds`. */
  get x(): number {
    return call(() => this[INNER].x);
  }

  /** y of `calibrated`, `placed` and `body_bounds`. */
  get y(): number {
    return call(() => this[INNER].y);
  }

  /** width of `calibrated`, `placed` and `body_bounds`. */
  get width(): number {
    return call(() => this[INNER].width);
  }

  /** height of `calibrated`, `placed` and `body_bounds`. */
  get height(): number {
    return call(() => this[INNER].height);
  }

  /** The source bounds of a `device` placement. */
  get bounds(): DeviceRect {
    return fromWasm(DeviceRect, call(() => this[INNER].bounds));
  }

  /** The destination point of a `device` placement. */
  get destination(): DevicePoint {
    return fromWasm(DevicePoint, call(() => this[INNER].destination));
  }

  /** The extent of a `device` placement. */
  get extent(): DevicePoint {
    return fromWasm(DevicePoint, call(() => this[INNER].extent));
  }

  equals(other: unknown): boolean {
    return other instanceof ImageDraw && this[INNER].equals(other[INNER]);
  }

  clone(): ImageDraw {
    return new ImageDraw(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** The recovered native font facts of a canonical rotated text run. */
export class TextNative {
  readonly [INNER]: Wasm.TextNative;

  constructor(escapement: number, height?: number, y?: number) {
    this[INNER] = call(() => new (wasm().TextNative)(escapement, height, y));
  }

  /** The escapement in tenths of a degree. */
  get escapement(): number {
    return this[INNER].escapement;
  }

  /** The recovered native height, if any. */
  get height(): number | undefined {
    return this[INNER].height;
  }

  /** The recovered native baseline, if any. */
  get y(): number | undefined {
    return this[INNER].y;
  }

  equals(other: unknown): boolean {
    return other instanceof TextNative && this[INNER].equals(other[INNER]);
  }

  clone(): TextNative {
    return new TextNative(this.escapement, this.height, this.y);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * A text run's resolved device facts: the declared bounds, the reference
 * point, the selected font identity bytes, and the alignment mode.
 */
export class TextRun {
  readonly [INNER]: Wasm.TextRun;

  constructor(
    bounds: DeviceRect,
    reference: DevicePoint,
    font: Uint8Array | readonly number[],
    align: number,
  ) {
    this[INNER] = call(
      () => new (wasm().TextRun)(bounds[INNER], reference[INNER], bytes(font), align),
    );
  }

  /** The declared run bounds (device units). */
  get bounds(): DeviceRect {
    return fromWasm(DeviceRect, this[INNER].bounds);
  }

  /** The reference point (device units). */
  get reference(): DevicePoint {
    return fromWasm(DevicePoint, this[INNER].reference);
  }

  /** The selected font identity bytes. */
  get font(): Uint8Array {
    return this[INNER].font;
  }

  /** The alignment mode. */
  get align(): number {
    return this[INNER].align;
  }

  equals(other: unknown): boolean {
    return other instanceof TextRun && this[INNER].equals(other[INNER]);
  }

  clone(): TextRun {
    return new TextRun(this.bounds, this.reference, this.font, this.align);
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options for the optional font facts of {@link TextDraw}. */
export interface TextDrawOptions {
  /** The font family identity, or `undefined` when the run carries none. */
  face?: string;
  /** The run colour (default black, `Color(0, 0, 0)`). */
  color?: Color;
  /** The whole-degree rotation, when the font carries an escapement. */
  rotation?: number;
  /** Whether the run is italic (default `false`). */
  italic?: boolean;
  /** Whether the run is underlined (default `false`). */
  underline?: boolean;
  /** Whether the run is struck out (default `false`). */
  strikeout?: boolean;
  /** The font weight (default `0`). */
  weight?: number;
  /** The horizontal anchor (default `"start"`). */
  anchor?: TextAnchor;
  /** The vertical placement (default `"at_y"`). */
  baseline?: BaselineMode;
  /** The recovered native font facts, if any. */
  native?: TextNative;
  /** Whether the run continues the previous run's font state (default `false`). */
  fontContinuation?: boolean;
  /** The run's resolved device facts, if any. */
  deviceRun?: TextRun;
}

/**
 * A text run in output space: resolved placement, font identity, anchors,
 * and content.
 */
export class TextDraw {
  readonly [INNER]: Wasm.TextDraw;

  constructor(
    x: number,
    y: number,
    fontHeight: number,
    content: string,
    options: TextDrawOptions = {},
  ) {
    this[INNER] = call(
      () =>
        new (wasm().TextDraw)(
          x,
          y,
          fontHeight,
          content,
          options.face,
          options.color === undefined ? undefined : options.color[INNER].clone(),
          options.rotation,
          options.italic ?? false,
          options.underline ?? false,
          options.strikeout ?? false,
          options.weight ?? 0,
          options.anchor ?? "start",
          options.baseline ?? "at_y",
          options.native === undefined ? undefined : options.native[INNER].clone(),
          options.fontContinuation ?? false,
          options.deviceRun === undefined ? undefined : options.deviceRun[INNER].clone(),
        ),
    );
  }

  /** The run's x coordinate in output space. */
  get x(): number {
    return this[INNER].x;
  }

  /** The run's y coordinate in output space. */
  get y(): number {
    return this[INNER].y;
  }

  /** The resolved font height in output units. */
  get fontHeight(): number {
    return this[INNER].fontHeight;
  }

  /** The font family identity, or `undefined` when the run carries none. */
  get face(): string | undefined {
    return this[INNER].face;
  }

  /** The run colour. */
  get color(): Color {
    return fromWasm(Color, this[INNER].color);
  }

  /** The whole-degree rotation, when the font carries an escapement. */
  get rotation(): number | undefined {
    return this[INNER].rotation;
  }

  /** Whether the run is italic. */
  get italic(): boolean {
    return this[INNER].italic;
  }

  /** Whether the run is underlined. */
  get underline(): boolean {
    return this[INNER].underline;
  }

  /** Whether the run is struck out. */
  get strikeout(): boolean {
    return this[INNER].strikeout;
  }

  /** The font weight (zero weights are omitted at emission). */
  get weight(): number {
    return this[INNER].weight;
  }

  /** The horizontal anchor. */
  get anchor(): TextAnchor {
    return this[INNER].anchor as TextAnchor;
  }

  /** The vertical placement. */
  get baseline(): BaselineMode {
    return this[INNER].baseline as BaselineMode;
  }

  /** The text content. */
  get content(): string {
    return this[INNER].content;
  }

  /** The recovered native font facts, if any. */
  get native(): TextNative | undefined {
    const native = this[INNER].native;
    return native === undefined ? undefined : fromWasm(TextNative, native);
  }

  /** Whether the run continues the previous run's font state. */
  get fontContinuation(): boolean {
    return this[INNER].fontContinuation;
  }

  /** The run's resolved device facts, if any. */
  get deviceRun(): TextRun | undefined {
    const run = this[INNER].deviceRun;
    return run === undefined ? undefined : fromWasm(TextRun, run);
  }

  equals(other: unknown): boolean {
    return other instanceof TextDraw && this[INNER].equals(other[INNER]);
  }

  clone(): TextDraw {
    return new TextDraw(this.x, this.y, this.fontHeight, this.content, {
      face: this.face,
      color: this.color,
      rotation: this.rotation,
      italic: this.italic,
      underline: this.underline,
      strikeout: this.strikeout,
      weight: this.weight,
      anchor: this.anchor,
      baseline: this.baseline,
      native: this.native,
      fontContinuation: this.fontContinuation,
      deviceRun: this.deviceRun,
    });
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * The drawn geometry of a run: `"shape"`, `"path"`, `"text"`, `"image"` or
 * `"bare_rect"`.
 *
 * The payload fields are attributes of the matching kind; reading a field
 * the kind does not carry throws an {@link EikogramError}.
 */
export class DrawBody {
  readonly [INNER]: Wasm.DrawBody;

  private constructor(inner: Wasm.DrawBody) {
    this[INNER] = inner;
  }

  /** A drawn shape body. */
  static fromShape(shape: ShapeDraw): DrawBody {
    return fromWasm(DrawBody, wasm().DrawBody.fromShape(shape[INNER]));
  }

  /** A drawn path body. */
  static fromPath(path: PathDraw): DrawBody {
    return fromWasm(DrawBody, wasm().DrawBody.fromPath(path[INNER]));
  }

  /** A drawn text body. */
  static fromText(text: TextDraw): DrawBody {
    return fromWasm(DrawBody, wasm().DrawBody.fromText(text[INNER]));
  }

  /** A placed embedded image body. */
  static fromImage(image: ImageDraw): DrawBody {
    return fromWasm(DrawBody, wasm().DrawBody.fromImage(image[INNER]));
  }

  /** A provenance bare-rectangle body. */
  static fromBareRect(rect: BareRect): DrawBody {
    return fromWasm(DrawBody, wasm().DrawBody.fromBareRect(rect[INNER]));
  }

  /** The body kind. */
  get kind(): DrawBodyKind {
    return this[INNER].kind as DrawBodyKind;
  }

  /** The shape of a `shape` body. */
  get shape(): ShapeDraw {
    return fromWasm(ShapeDraw, call(() => this[INNER].shape));
  }

  /** The path of a `path` body. */
  get path(): PathDraw {
    return fromWasm(PathDraw, call(() => this[INNER].path));
  }

  /** The text run of a `text` body. */
  get text(): TextDraw {
    return fromWasm(TextDraw, call(() => this[INNER].text));
  }

  /** The image draw of an `image` body. */
  get image(): ImageDraw {
    return fromWasm(ImageDraw, call(() => this[INNER].image));
  }

  /** The provenance bare rect of a `bare_rect` body. */
  get bareRect(): BareRect {
    return fromWasm(BareRect, call(() => this[INNER].bareRect));
  }

  equals(other: unknown): boolean {
    return other instanceof DrawBody && this[INNER].equals(other[INNER]);
  }

  clone(): DrawBody {
    return new DrawBody(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** Options for {@link Draw}. The defaults equal the Rust `Draw::default()`. */
export interface DrawOptions {
  /** The run's paint (default an empty paint). */
  paint?: PathPaint;
  /** How the paint attaches to the geometry (default `region_fill_first`). */
  arrangement?: Arrangement;
  /** The drawn geometry (default a zero-size rectangle shape). */
  body?: DrawBody;
  /** The device-space local origin the run's coordinates are relative to. */
  origin?: DevicePoint;
  /** The run's device-unit scale override. */
  scale?: number;
  /** The rectangular clip bracket wrapped around this run alone. */
  clipBracket?: DeviceRect;
  /** Whether the run joins the previous run's clip bracket (default `false`). */
  clipJoin?: boolean;
  /** The world transform the run applies to its own geometry. */
  worldTransform?: Matrix;
  /** The run's carried provenance payload. */
  provenance?: Provenance;
  /** The run's resolved device paint. */
  devicePaint?: DevicePaint;
}

/**
 * A drawn run: geometry, paint and the authoring arrangement, plus the
 * run's resolved lowering facts (origin, scale override, clip bracket,
 * clip join, world transform, provenance, and device paint).
 */
export class Draw {
  readonly [INNER]: Wasm.Draw;

  constructor(options: DrawOptions = {}) {
    this[INNER] = call(
      () =>
        new (wasm().Draw)(
          options.paint === undefined ? undefined : options.paint[INNER].clone(),
          options.arrangement === undefined ? undefined : options.arrangement[INNER].clone(),
          options.body === undefined ? undefined : options.body[INNER].clone(),
          options.origin === undefined ? undefined : options.origin[INNER].clone(),
          options.scale,
          options.clipBracket === undefined ? undefined : options.clipBracket[INNER].clone(),
          options.clipJoin ?? false,
          options.worldTransform === undefined ? undefined : options.worldTransform[INNER].clone(),
          options.provenance === undefined ? undefined : options.provenance[INNER].clone(),
          options.devicePaint === undefined ? undefined : options.devicePaint[INNER].clone(),
        ),
    );
  }

  /** The run's paint: fill, stroke and clip reference. */
  get paint(): PathPaint {
    return fromWasm(PathPaint, this[INNER].paint);
  }

  /** How the paint attaches to the geometry. */
  get arrangement(): Arrangement {
    return fromWasm(Arrangement, this[INNER].arrangement);
  }

  /** The drawn geometry. */
  get body(): DrawBody {
    return fromWasm(DrawBody, this[INNER].body);
  }

  /** The device-space local origin the run's coordinates are relative to. */
  get origin(): DevicePoint | undefined {
    const origin = this[INNER].origin;
    return origin === undefined ? undefined : fromWasm(DevicePoint, origin);
  }

  /** The run's device-unit scale override, if any. */
  get scale(): number | undefined {
    return this[INNER].scale;
  }

  /** The rectangular clip bracket wrapped around this run alone, if any. */
  get clipBracket(): DeviceRect | undefined {
    const rect = this[INNER].clipBracket;
    return rect === undefined ? undefined : fromWasm(DeviceRect, rect);
  }

  /** Whether the run joins the previous run's clip bracket. */
  get clipJoin(): boolean {
    return this[INNER].clipJoin;
  }

  /** The world transform the run applies to its own geometry, if any. */
  get worldTransform(): Matrix | undefined {
    const matrix = this[INNER].worldTransform;
    return matrix === undefined ? undefined : fromWasm(Matrix, matrix);
  }

  /** The run's carried provenance payload, if any. */
  get provenance(): Provenance | undefined {
    const provenance = this[INNER].provenance;
    return provenance === undefined ? undefined : fromWasm(Provenance, provenance);
  }

  /** The run's resolved device paint, if any. */
  get devicePaint(): DevicePaint | undefined {
    const paint = this[INNER].devicePaint;
    return paint === undefined ? undefined : fromWasm(DevicePaint, paint);
  }

  equals(other: unknown): boolean {
    return other instanceof Draw && this[INNER].equals(other[INNER]);
  }

  clone(): Draw {
    return fromWasm(Draw, this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * One display-list item.
 *
 * `kind` is `"group_open"`, `"group_close"`, `"state_push"`, `"state_pop"`,
 * `"define_clip"`, `"define_raster_pattern"`, `"define_hatch_pattern"`,
 * `"clip_rectangle"`, `"clip_reset"`, `"clip_from_path"` or `"draw"`. The
 * payload fields are attributes of the matching kind; reading a field the
 * kind does not carry throws an {@link EikogramError}.
 */
export class Item {
  readonly [INNER]: Wasm.Item;

  private constructor(inner: Wasm.Item) {
    this[INNER] = inner;
  }

  /** Open a transform group; content until the matching `groupClose()` is transformed. */
  static groupOpen(transform: Matrix): Item {
    return fromWasm(Item, wasm().Item.groupOpen(transform[INNER]));
  }

  /** Close the innermost open transform group. */
  static groupClose(): Item {
    return fromWasm(Item, wasm().Item.groupClose());
  }

  /** Push the canvas state (no transform change). */
  static statePush(): Item {
    return fromWasm(Item, wasm().Item.statePush());
  }

  /** Pop the innermost pushed canvas state. */
  static statePop(): Item {
    return fromWasm(Item, wasm().Item.statePop());
  }

  /** Define a clip: an id plus the clip shape. */
  static defineClip(clip: ClipDef): Item {
    return fromWasm(Item, wasm().Item.defineClip(clip[INNER]));
  }

  /** Define a raster pattern. */
  static defineRasterPattern(pattern: RasterPatternDef): Item {
    return fromWasm(Item, wasm().Item.defineRasterPattern(pattern[INNER]));
  }

  /** Define a hatch pattern. */
  static defineHatchPattern(pattern: HatchPatternDef): Item {
    return fromWasm(Item, wasm().Item.defineHatchPattern(pattern[INNER]));
  }

  /** Intersect the canvas clip with a device-space rectangle. */
  static clipRectangle(rect: DeviceRect): Item {
    return fromWasm(Item, wasm().Item.clipRectangle(rect[INNER]));
  }

  /** Reset the canvas clip to the default region. */
  static clipReset(): Item {
    return fromWasm(Item, wasm().Item.clipReset());
  }

  /** Select the current drawing path as the canvas clip. */
  static clipFromPath(): Item {
    return fromWasm(Item, wasm().Item.clipFromPath());
  }

  /** A drawn run (the Rust `Item::Draw`). */
  static fromDraw(draw: Draw): Item {
    return fromWasm(Item, wasm().Item.fromDraw(draw[INNER]));
  }

  /** The item kind. */
  get kind(): ItemKind {
    return this[INNER].kind as ItemKind;
  }

  /** The transform of a `group_open` item. */
  get transform(): Matrix {
    return fromWasm(Matrix, call(() => this[INNER].transform));
  }

  /** The clip definition of a `define_clip` item. */
  get clip(): ClipDef {
    return fromWasm(ClipDef, call(() => this[INNER].clip));
  }

  /** The raster pattern definition of a `define_raster_pattern` item. */
  get rasterPattern(): RasterPatternDef {
    return fromWasm(RasterPatternDef, call(() => this[INNER].rasterPattern));
  }

  /** The hatch pattern definition of a `define_hatch_pattern` item. */
  get hatchPattern(): HatchPatternDef {
    return fromWasm(HatchPatternDef, call(() => this[INNER].hatchPattern));
  }

  /** The device rectangle of a `clip_rectangle` item. */
  get rect(): DeviceRect {
    return fromWasm(DeviceRect, call(() => this[INNER].rect));
  }

  /** The drawn run of a `draw` item. */
  get draw(): Draw {
    return fromWasm(Draw, call(() => this[INNER].draw));
  }

  equals(other: unknown): boolean {
    return other instanceof Item && this[INNER].equals(other[INNER]);
  }

  clone(): Item {
    return new Item(this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/**
 * The drawing: canvas plus ordered display list.
 *
 * Mutable: `push(item)` and `extend(items)` append display-list items;
 * `items` returns a fresh array of the current items.
 */
export class Drawing {
  readonly [INNER]: Wasm.Drawing;

  constructor(canvas: Canvas, items: readonly Item[] = []) {
    this[INNER] = new (wasm().Drawing)(
      canvas[INNER],
      items.map((item) => item[INNER].clone()),
    );
  }

  /** The drawing canvas: output dimensions and the preamble anchor. */
  get canvas(): Canvas {
    return fromWasm(Canvas, this[INNER].canvas);
  }

  /** The ordered display list: transform groups, definitions, clips and drawn runs. */
  get items(): Item[] {
    return this[INNER].items.map((item) => fromWasm(Item, item));
  }

  /** The number of display-list items. */
  get length(): number {
    return this[INNER].len();
  }

  /** Append one display-list item. */
  push(item: Item): void {
    this[INNER].push(item[INNER]);
  }

  /** Append several display-list items. */
  extend(items: readonly Item[]): void {
    this[INNER].extend(items.map((item) => item[INNER].clone()));
  }

  /** Iterate the display-list items in order (a fresh snapshot array). */
  [Symbol.iterator](): Iterator<Item> {
    return this.items[Symbol.iterator]();
  }

  equals(other: unknown): boolean {
    return other instanceof Drawing && this[INNER].equals(other[INNER]);
  }

  /** A fresh, independent copy of this drawing. */
  clone(): Drawing {
    return fromWasm(Drawing, this[INNER].clone());
  }

  toString(): string {
    return this[INNER].toString();
  }
}

/** One recorded loss: a stable machine-readable code and a human-readable detail. */
export class LossEntry {
  readonly [INNER]: Wasm.LossEntry;

  constructor(code: string, detail: string) {
    this[INNER] = new (wasm().LossEntry)(code, detail);
  }

  /** The stable machine-readable loss code (for example `"unsupported-element"`). */
  get code(): string {
    return this[INNER].code;
  }

  /** The human-readable detail. */
  get detail(): string {
    return this[INNER].detail;
  }

  equals(other: unknown): boolean {
    return other instanceof LossEntry && this[INNER].equals(other[INNER]);
  }

  clone(): LossEntry {
    return new LossEntry(this.code, this.detail);
  }

  /** `"<code>: <detail>"`. */
  toString(): string {
    return this[INNER].toString();
  }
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
  readonly [INNER]: Wasm.LossReport;

  constructor(entries: readonly LossEntry[] = []) {
    this[INNER] = new (wasm().LossReport)(entries.map((entry) => entry[INNER].clone()));
  }

  /** The report that lost nothing. */
  static faithful(): LossReport {
    return fromWasm(LossReport, wasm().LossReport.faithful());
  }

  /** A one-entry report. */
  static loss(code: string, detail: string): LossReport {
    return fromWasm(LossReport, wasm().LossReport.loss(code, detail));
  }

  /** The recorded losses in order (fresh copies on every access). */
  get entries(): LossEntry[] {
    return this[INNER].entries.map((entry) => fromWasm(LossEntry, entry));
  }

  /** Whether the projection lost nothing. */
  get isFaithful(): boolean {
    return this[INNER].isFaithful;
  }

  /** The number of recorded losses. */
  get length(): number {
    return this[INNER].len();
  }

  /** Record one loss. */
  push(code: string, detail: string): void {
    this[INNER].push(code, detail);
  }

  /** Append another report's losses to this one. */
  merge(other: LossReport): void {
    this[INNER].merge(other[INNER]);
  }

  /**
   * Throw a {@link LossError} (carrying this report in `loss`) when the
   * report is not faithful; do nothing when it is faithful — the "faithful
   * or loud" projection contract.
   */
  raiseForLoss(): void {
    if (!this.isFaithful) {
      throw new LossError(this.toString(), this);
    }
  }

  /** Iterate the recorded losses in order (a fresh snapshot array). */
  [Symbol.iterator](): Iterator<LossEntry> {
    return this.entries[Symbol.iterator]();
  }

  equals(other: unknown): boolean {
    return other instanceof LossReport && this[INNER].equals(other[INNER]);
  }

  /** A fresh, independent copy of this report. */
  clone(): LossReport {
    return fromWasm(LossReport, this[INNER].clone());
  }

  /** `"faithful projection"` or `"<code>: <detail>; ..."`. */
  toString(): string {
    return this[INNER].toString();
  }
}
