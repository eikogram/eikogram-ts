//! wasm-bindgen wrappers for the Drawing Model drawing vocabulary: canvas,
//! preamble, definitions, drawn shapes, display-list items, and the drawing
//! itself.

use eikogram::{
    ArcForm as CoreArcForm, ArcKind as CoreArcKind, BareRect as CoreBareRect, Canvas as CoreCanvas,
    ClipDef as CoreClipDef, ClipShape as CoreClipShape, DevicePoint as CoreDevicePoint,
    DeviceRect as CoreDeviceRect, Draw as CoreDraw, DrawBody as CoreDrawBody,
    Drawing as CoreDrawing, FigurePaint as CoreFigurePaint, HatchPatternDef as CoreHatchPatternDef,
    HatchStyle as CoreHatchStyle, ImageArrangement as CoreImageArrangement,
    ImageDraw as CoreImageDraw, Item as CoreItem, PathDraw as CorePathDraw,
    PathProgram as CorePathProgram, Preamble as CorePreamble, Provenance as CoreProvenance,
    RasterPatternDef as CoreRasterPatternDef, ShapeDraw as CoreShapeDraw,
    ShapeKind as CoreShapeKind,
};
use wasm_bindgen::prelude::*;

use crate::geometry::{Matrix, PathGeometry};
use crate::paint::{Arrangement, Color, DevicePaint, PathPaint};
use crate::raster::Raster;
use crate::text::TextDraw;
use crate::{absent, js_bool, quoted, to_i64, to_u32, to_u64};

/// The preamble anchor: a translate applied to all content.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Preamble {
    pub(crate) inner: CorePreamble,
}

#[wasm_bindgen]
impl Preamble {
    /// The preamble anchor: the translate `(tx, ty)` applied to all content.
    #[wasm_bindgen(constructor)]
    pub fn new(tx: f64, ty: f64) -> Preamble {
        Self {
            inner: CorePreamble { tx, ty },
        }
    }

    /// The x translation applied to all content.
    #[wasm_bindgen(getter)]
    pub fn tx(&self) -> f64 {
        self.inner.tx
    }

    /// The y translation applied to all content.
    #[wasm_bindgen(getter)]
    pub fn ty(&self) -> f64 {
        self.inner.ty
    }

    /// Whether `other` is a `Preamble` with equal values.
    pub fn equals(&self, other: &Preamble) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this preamble.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Preamble {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("Preamble(tx={:?}, ty={:?})", self.inner.tx, self.inner.ty)
    }
}

/// The drawing canvas: output dimensions (y-down document pixels) and the
/// preamble anchor applied to all content.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Canvas {
    pub(crate) inner: CoreCanvas,
}

#[wasm_bindgen]
impl Canvas {
    /// The drawing canvas: output `width` and `height`, the preamble anchor,
    /// the repair and namespace flags, and the integer
    /// device-units-per-canvas-unit `scale`.
    #[wasm_bindgen(constructor)]
    pub fn new(
        width: f64,
        height: f64,
        preamble: &Preamble,
        degenerate_y_repair: bool,
        alias_namespace: bool,
        scale: f64,
    ) -> Result<Canvas, JsError> {
        Ok(Self {
            inner: CoreCanvas {
                width,
                height,
                preamble: preamble.inner,
                degenerate_y_repair,
                alias_namespace,
                scale: to_u64(scale, "scale")?,
            },
        })
    }

    /// The canvas width in output units.
    #[wasm_bindgen(getter)]
    pub fn width(&self) -> f64 {
        self.inner.width
    }

    /// The canvas height in output units.
    #[wasm_bindgen(getter)]
    pub fn height(&self) -> f64 {
        self.inner.height
    }

    /// The preamble anchor applied to all content.
    #[wasm_bindgen(getter)]
    pub fn preamble(&self) -> Preamble {
        Preamble {
            inner: self.inner.preamble,
        }
    }

    /// Whether the canvas's y-range was sign-degenerate and repaired.
    #[wasm_bindgen(getter, js_name = "degenerateYRepair")]
    pub fn degenerate_y_repair(&self) -> bool {
        self.inner.degenerate_y_repair
    }

    /// Whether the canvas namespace is also declared under its alias.
    #[wasm_bindgen(getter, js_name = "aliasNamespace")]
    pub fn alias_namespace(&self) -> bool {
        self.inner.alias_namespace
    }

    /// The integer device-units-per-canvas-unit mapping (1 maps coordinates
    /// directly).
    #[wasm_bindgen(getter)]
    pub fn scale(&self) -> f64 {
        self.inner.scale as f64
    }

    /// Whether `other` is a `Canvas` with equal values.
    pub fn equals(&self, other: &Canvas) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this canvas.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Canvas {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "Canvas(width={:?}, height={:?}, scale={})",
            self.inner.width, self.inner.height, self.inner.scale
        )
    }
}

/// A device-space point (resolved record coordinates).
#[wasm_bindgen]
#[derive(Clone)]
pub struct DevicePoint {
    pub(crate) inner: CoreDevicePoint,
}

impl DevicePoint {
    pub(crate) fn from_core(inner: CoreDevicePoint) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl DevicePoint {
    /// A device-space point from its integer coordinates.
    #[wasm_bindgen(constructor)]
    pub fn new(x: f64, y: f64) -> Result<DevicePoint, JsError> {
        Ok(Self {
            inner: CoreDevicePoint {
                x: to_i64(x, "x")?,
                y: to_i64(y, "y")?,
            },
        })
    }

    #[wasm_bindgen(getter)]
    pub fn x(&self) -> f64 {
        self.inner.x as f64
    }

    #[wasm_bindgen(getter)]
    pub fn y(&self) -> f64 {
        self.inner.y as f64
    }

    /// Whether `other` is a `DevicePoint` with equal coordinates.
    pub fn equals(&self, other: &DevicePoint) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this point.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> DevicePoint {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("DevicePoint(x={}, y={})", self.inner.x, self.inner.y)
    }
}

/// A device-space rectangle (resolved record coordinates).
#[wasm_bindgen]
#[derive(Clone)]
pub struct DeviceRect {
    pub(crate) inner: CoreDeviceRect,
}

impl DeviceRect {
    pub(crate) fn from_core(inner: CoreDeviceRect) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl DeviceRect {
    /// A device-space rectangle from its integer edges.
    #[wasm_bindgen(constructor)]
    pub fn new(left: f64, top: f64, right: f64, bottom: f64) -> Result<DeviceRect, JsError> {
        Ok(Self {
            inner: CoreDeviceRect {
                left: to_i64(left, "left")?,
                top: to_i64(top, "top")?,
                right: to_i64(right, "right")?,
                bottom: to_i64(bottom, "bottom")?,
            },
        })
    }

    #[wasm_bindgen(getter)]
    pub fn left(&self) -> f64 {
        self.inner.left as f64
    }

    #[wasm_bindgen(getter)]
    pub fn top(&self) -> f64 {
        self.inner.top as f64
    }

    #[wasm_bindgen(getter)]
    pub fn right(&self) -> f64 {
        self.inner.right as f64
    }

    #[wasm_bindgen(getter)]
    pub fn bottom(&self) -> f64 {
        self.inner.bottom as f64
    }

    /// Whether `other` is a `DeviceRect` with equal edges.
    pub fn equals(&self, other: &DeviceRect) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this rectangle.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> DeviceRect {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "DeviceRect(left={}, top={}, right={}, bottom={})",
            self.inner.left, self.inner.top, self.inner.right, self.inner.bottom
        )
    }
}

fn clip_shape_kind(shape: &CoreClipShape) -> &'static str {
    match shape {
        CoreClipShape::Bounds(_) => "bounds",
        CoreClipShape::Path(_) => "path",
    }
}

/// The clip shape: bounds (emitted as the four-corner contour) or carried
/// path geometry.
///
/// `kind` is `"bounds"` or `"path"`; `geometry` is the carried path
/// geometry in both cases.
#[wasm_bindgen]
#[derive(Clone)]
pub struct ClipShape {
    pub(crate) inner: CoreClipShape,
}

impl ClipShape {
    pub(crate) fn from_core(inner: CoreClipShape) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl ClipShape {
    /// `ClipShape.bounds(geometry)` — a clip shape from its bounds geometry.
    pub fn bounds(geometry: &PathGeometry) -> ClipShape {
        Self::from_core(CoreClipShape::Bounds(geometry.inner.clone()))
    }

    /// `ClipShape.path(geometry)` — a clip shape from carried path geometry.
    pub fn path(geometry: &PathGeometry) -> ClipShape {
        Self::from_core(CoreClipShape::Path(geometry.inner.clone()))
    }

    /// The clip shape kind: `"bounds"` or `"path"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        clip_shape_kind(&self.inner).to_string()
    }

    /// The clip's path geometry.
    #[wasm_bindgen(getter)]
    pub fn geometry(&self) -> PathGeometry {
        let geometry = match &self.inner {
            CoreClipShape::Bounds(geometry) | CoreClipShape::Path(geometry) => geometry.clone(),
        };
        PathGeometry::from_core(geometry)
    }

    /// Whether `other` is a `ClipShape` with equal values.
    pub fn equals(&self, other: &ClipShape) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this clip shape.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> ClipShape {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("ClipShape(kind={})", quoted(clip_shape_kind(&self.inner)))
    }
}

/// A clip definition: an id plus the clip shape.
#[wasm_bindgen]
#[derive(Clone)]
pub struct ClipDef {
    pub(crate) inner: CoreClipDef,
}

#[wasm_bindgen]
impl ClipDef {
    /// A clip definition: the clip definition `id` and its `shape`.
    #[wasm_bindgen(constructor)]
    pub fn new(id: f64, shape: &ClipShape) -> Result<ClipDef, JsError> {
        Ok(Self {
            inner: CoreClipDef {
                id: to_u32(id, "id")?,
                shape: shape.inner.clone(),
            },
        })
    }

    #[wasm_bindgen(getter)]
    pub fn id(&self) -> u32 {
        self.inner.id
    }

    /// The clip shape.
    #[wasm_bindgen(getter)]
    pub fn shape(&self) -> ClipShape {
        ClipShape::from_core(self.inner.shape.clone())
    }

    /// The clip shape kind: `"bounds"` or `"path"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        clip_shape_kind(&self.inner.shape).to_string()
    }

    /// The clip's path geometry.
    #[wasm_bindgen(getter)]
    pub fn geometry(&self) -> PathGeometry {
        let geometry = match &self.inner.shape {
            CoreClipShape::Bounds(geometry) | CoreClipShape::Path(geometry) => geometry.clone(),
        };
        PathGeometry::from_core(geometry)
    }

    /// Whether `other` is a `ClipDef` with equal values.
    pub fn equals(&self, other: &ClipDef) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this clip definition.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> ClipDef {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "ClipDef(id={}, kind={})",
            self.inner.id,
            quoted(clip_shape_kind(&self.inner.shape))
        )
    }
}

/// A raster pattern definition: an embedded image plus the pattern wrapper
/// that fills reference it. Width/height are the image's pixel dimensions.
#[wasm_bindgen]
#[derive(Clone)]
pub struct RasterPatternDef {
    pub(crate) inner: CoreRasterPatternDef,
}

#[wasm_bindgen]
impl RasterPatternDef {
    /// A raster pattern definition: the definition `id`, the embedded
    /// `raster` payload, and the image's pixel `width` and `height`.
    #[wasm_bindgen(constructor)]
    pub fn new(
        id: f64,
        raster: &Raster,
        width: f64,
        height: f64,
    ) -> Result<RasterPatternDef, JsError> {
        Ok(Self {
            inner: CoreRasterPatternDef {
                id: to_u32(id, "id")?,
                raster: raster.inner.clone(),
                width: to_i64(width, "width")?,
                height: to_i64(height, "height")?,
            },
        })
    }

    #[wasm_bindgen(getter)]
    pub fn id(&self) -> u32 {
        self.inner.id
    }

    #[wasm_bindgen(getter)]
    pub fn raster(&self) -> Raster {
        Raster::from_core(self.inner.raster.clone())
    }

    #[wasm_bindgen(getter)]
    pub fn width(&self) -> f64 {
        self.inner.width as f64
    }

    #[wasm_bindgen(getter)]
    pub fn height(&self) -> f64 {
        self.inner.height as f64
    }

    /// Whether `other` is a `RasterPatternDef` with equal values.
    pub fn equals(&self, other: &RasterPatternDef) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this definition.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> RasterPatternDef {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "RasterPatternDef(id={}, width={}, height={})",
            self.inner.id, self.inner.width, self.inner.height
        )
    }
}

pub(crate) fn hatch_style_name(style: CoreHatchStyle) -> &'static str {
    match style {
        CoreHatchStyle::Horizontal => "horizontal",
        CoreHatchStyle::Vertical => "vertical",
        CoreHatchStyle::ForwardDiagonal => "forward_diagonal",
        CoreHatchStyle::BackDiagonal => "back_diagonal",
        CoreHatchStyle::Cross => "cross",
        CoreHatchStyle::DiagonalCross => "diagonal_cross",
    }
}

fn parse_hatch_style(value: &str) -> Result<CoreHatchStyle, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "horizontal" => Ok(CoreHatchStyle::Horizontal),
        "vertical" => Ok(CoreHatchStyle::Vertical),
        "forward_diagonal" => Ok(CoreHatchStyle::ForwardDiagonal),
        "back_diagonal" => Ok(CoreHatchStyle::BackDiagonal),
        "cross" => Ok(CoreHatchStyle::Cross),
        "diagonal_cross" => Ok(CoreHatchStyle::DiagonalCross),
        _ => Err(JsError::new(&format!(
            "unknown hatch style {value:?} (expected 'horizontal', 'vertical', 'forward_diagonal', 'back_diagonal', 'cross' or 'diagonal_cross')"
        ))),
    }
}

/// A hatch pattern definition: the tile geometry drawn in the hatch colour
/// over an optional background.
#[wasm_bindgen]
#[derive(Clone)]
pub struct HatchPatternDef {
    pub(crate) inner: CoreHatchPatternDef,
}

#[wasm_bindgen]
impl HatchPatternDef {
    /// A hatch pattern definition: the definition `id`, the cross-hatch
    /// `style`, the `foreground` colour, and the optional `background`
    /// colour.
    #[wasm_bindgen(constructor)]
    pub fn new(
        id: String,
        style: String,
        foreground: &Color,
        background: Option<Color>,
    ) -> Result<HatchPatternDef, JsError> {
        Ok(Self {
            inner: CoreHatchPatternDef {
                id,
                style: parse_hatch_style(&style)?,
                foreground: foreground.inner,
                background: background.map(|color| color.inner),
            },
        })
    }

    #[wasm_bindgen(getter)]
    pub fn id(&self) -> String {
        self.inner.id.clone()
    }

    /// The cross-hatch family.
    #[wasm_bindgen(getter)]
    pub fn style(&self) -> String {
        hatch_style_name(self.inner.style).to_string()
    }

    #[wasm_bindgen(getter)]
    pub fn foreground(&self) -> Color {
        Color::from_core(self.inner.foreground)
    }

    #[wasm_bindgen(getter)]
    pub fn background(&self) -> Option<Color> {
        self.inner.background.map(Color::from_core)
    }

    /// Whether `other` is a `HatchPatternDef` with equal values.
    pub fn equals(&self, other: &HatchPatternDef) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this definition.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> HatchPatternDef {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "HatchPatternDef(id={}, style={})",
            quoted(&self.inner.id),
            quoted(hatch_style_name(self.inner.style))
        )
    }
}

/// The provenance rectangle: attribute values in carried textual form.
#[wasm_bindgen]
#[derive(Clone)]
pub struct BareRect {
    pub(crate) inner: CoreBareRect,
}

impl BareRect {
    pub(crate) fn from_core(inner: CoreBareRect) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl BareRect {
    /// A provenance rectangle: the `x`, `y`, `width` and `height` attribute
    /// values in their carried textual form, plus the `fill` colour in its
    /// reference hex form.
    #[wasm_bindgen(constructor)]
    pub fn new(x: String, y: String, width: String, height: String, fill: String) -> BareRect {
        Self {
            inner: CoreBareRect {
                x,
                y,
                width,
                height,
                fill,
            },
        }
    }

    #[wasm_bindgen(getter)]
    pub fn x(&self) -> String {
        self.inner.x.clone()
    }

    #[wasm_bindgen(getter)]
    pub fn y(&self) -> String {
        self.inner.y.clone()
    }

    #[wasm_bindgen(getter)]
    pub fn width(&self) -> String {
        self.inner.width.clone()
    }

    #[wasm_bindgen(getter)]
    pub fn height(&self) -> String {
        self.inner.height.clone()
    }

    #[wasm_bindgen(getter)]
    pub fn fill(&self) -> String {
        self.inner.fill.clone()
    }

    /// Whether `other` is a `BareRect` with equal values.
    pub fn equals(&self, other: &BareRect) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this rectangle.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> BareRect {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "BareRect(x={}, y={}, width={}, height={}, fill={})",
            quoted(&self.inner.x),
            quoted(&self.inner.y),
            quoted(&self.inner.width),
            quoted(&self.inner.height),
            quoted(&self.inner.fill)
        )
    }
}

fn provenance_kind(provenance: &CoreProvenance) -> &'static str {
    match provenance {
        CoreProvenance::RectText(_) => "rect_text",
        CoreProvenance::StrokeColor(_) => "stroke_color",
        CoreProvenance::Jpeg => "jpeg",
    }
}

/// A drawn run's carried provenance payload.
///
/// `kind` is `"rect_text"`, `"stroke_color"` or `"jpeg"`. `rect` belongs to
/// `"rect_text"` and `color` to `"stroke_color"`; reading a field the kind
/// does not carry throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Provenance {
    pub(crate) inner: CoreProvenance,
}

impl Provenance {
    pub(crate) fn from_core(inner: CoreProvenance) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Provenance {
    /// `Provenance.rectText(rect)` — a rectangle's textual attribute values
    /// plus its reference hex fill.
    #[wasm_bindgen(js_name = "rectText")]
    pub fn rect_text(rect: &BareRect) -> Provenance {
        Self {
            inner: CoreProvenance::RectText(rect.inner.clone()),
        }
    }

    /// `Provenance.strokeColor(color)` — a stroke's resolved colour.
    #[wasm_bindgen(js_name = "strokeColor")]
    pub fn stroke_color(color: &Color) -> Provenance {
        Self {
            inner: CoreProvenance::StrokeColor(color.inner),
        }
    }

    /// `Provenance.jpeg()` — a JPEG media payload.
    pub fn jpeg() -> Provenance {
        Self {
            inner: CoreProvenance::Jpeg,
        }
    }

    /// `"rect_text"`, `"stroke_color"` or `"jpeg"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        provenance_kind(&self.inner).to_string()
    }

    /// The `rect` of a `rect_text` provenance.
    #[wasm_bindgen(getter)]
    pub fn rect(&self) -> Result<BareRect, JsError> {
        match &self.inner {
            CoreProvenance::RectText(rect) => Ok(BareRect::from_core(rect.clone())),
            _ => Err(absent(provenance_kind(&self.inner), "rect")),
        }
    }

    /// The `color` of a `stroke_color` provenance.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Result<Color, JsError> {
        match &self.inner {
            CoreProvenance::StrokeColor(color) => Ok(Color::from_core(*color)),
            _ => Err(absent(provenance_kind(&self.inner), "color")),
        }
    }

    /// Whether `other` is a `Provenance` with equal values.
    pub fn equals(&self, other: &Provenance) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this provenance payload.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Provenance {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("Provenance(kind={})", quoted(provenance_kind(&self.inner)))
    }
}

fn shape_kind_name(kind: &CoreShapeKind) -> &'static str {
    match kind {
        CoreShapeKind::Rect { .. } => "rect",
        CoreShapeKind::RoundedRect { .. } => "rounded_rect",
        CoreShapeKind::Ellipse { .. } => "ellipse",
    }
}

/// The geometry of a drawn shape in output space.
///
/// The Rust `ShapeKind` is flattened into this class: `kind` is `"rect"`,
/// `"rounded_rect"` or `"ellipse"`; the geometry fields are attributes of
/// the matching kind and reading a field the kind does not carry throws an
/// error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct ShapeDraw {
    pub(crate) inner: CoreShapeDraw,
}

impl ShapeDraw {
    pub(crate) fn from_core(inner: CoreShapeDraw) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl ShapeDraw {
    /// `ShapeDraw.rect(x, y, width, height)` — a rectangle.
    pub fn rect(x: f64, y: f64, width: f64, height: f64) -> ShapeDraw {
        Self::from_core(CoreShapeDraw {
            kind: CoreShapeKind::Rect {
                x,
                y,
                width,
                height,
            },
        })
    }

    /// `ShapeDraw.roundedRect(x, y, width, height, rx, ry)` — a rounded
    /// rectangle with corner radii `rx` and `ry`.
    #[wasm_bindgen(js_name = "roundedRect")]
    pub fn rounded_rect(x: f64, y: f64, width: f64, height: f64, rx: f64, ry: f64) -> ShapeDraw {
        Self::from_core(CoreShapeDraw {
            kind: CoreShapeKind::RoundedRect {
                x,
                y,
                width,
                height,
                rx,
                ry,
            },
        })
    }

    /// `ShapeDraw.ellipse(cx, cy, rx, ry)` — an ellipse centred on `(cx, cy)`
    /// with extents `rx` and `ry`.
    pub fn ellipse(cx: f64, cy: f64, rx: f64, ry: f64) -> ShapeDraw {
        Self::from_core(CoreShapeDraw {
            kind: CoreShapeKind::Ellipse { cx, cy, rx, ry },
        })
    }

    /// The shape kind: `"rect"`, `"rounded_rect"` or `"ellipse"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        shape_kind_name(&self.inner.kind).to_string()
    }

    /// `x` of `rect` and `rounded_rect`.
    #[wasm_bindgen(getter)]
    pub fn x(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::Rect { x, .. } | CoreShapeKind::RoundedRect { x, .. } => Ok(*x),
            _ => Err(absent(shape_kind_name(&self.inner.kind), "x")),
        }
    }

    /// `y` of `rect` and `rounded_rect`.
    #[wasm_bindgen(getter)]
    pub fn y(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::Rect { y, .. } | CoreShapeKind::RoundedRect { y, .. } => Ok(*y),
            _ => Err(absent(shape_kind_name(&self.inner.kind), "y")),
        }
    }

    /// `width` of `rect` and `rounded_rect`.
    #[wasm_bindgen(getter)]
    pub fn width(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::Rect { width, .. } | CoreShapeKind::RoundedRect { width, .. } => {
                Ok(*width)
            }
            _ => Err(absent(shape_kind_name(&self.inner.kind), "width")),
        }
    }

    /// `height` of `rect` and `rounded_rect`.
    #[wasm_bindgen(getter)]
    pub fn height(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::Rect { height, .. } | CoreShapeKind::RoundedRect { height, .. } => {
                Ok(*height)
            }
            _ => Err(absent(shape_kind_name(&self.inner.kind), "height")),
        }
    }

    /// `rx` of `rounded_rect` and `ellipse`.
    #[wasm_bindgen(getter)]
    pub fn rx(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::RoundedRect { rx, .. } | CoreShapeKind::Ellipse { rx, .. } => Ok(*rx),
            _ => Err(absent(shape_kind_name(&self.inner.kind), "rx")),
        }
    }

    /// `ry` of `rounded_rect` and `ellipse`.
    #[wasm_bindgen(getter)]
    pub fn ry(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::RoundedRect { ry, .. } | CoreShapeKind::Ellipse { ry, .. } => Ok(*ry),
            _ => Err(absent(shape_kind_name(&self.inner.kind), "ry")),
        }
    }

    /// `cx` of `ellipse`.
    #[wasm_bindgen(getter)]
    pub fn cx(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::Ellipse { cx, .. } => Ok(*cx),
            _ => Err(absent(shape_kind_name(&self.inner.kind), "cx")),
        }
    }

    /// `cy` of `ellipse`.
    #[wasm_bindgen(getter)]
    pub fn cy(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreShapeKind::Ellipse { cy, .. } => Ok(*cy),
            _ => Err(absent(shape_kind_name(&self.inner.kind), "cy")),
        }
    }

    /// Whether `other` is a `ShapeDraw` with equal values.
    pub fn equals(&self, other: &ShapeDraw) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this shape.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> ShapeDraw {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "ShapeDraw(kind={})",
            quoted(shape_kind_name(&self.inner.kind))
        )
    }
}

fn figure_paint_name(paint: CoreFigurePaint) -> &'static str {
    match paint {
        CoreFigurePaint::Fill => "fill",
        CoreFigurePaint::Stroke => "stroke",
        CoreFigurePaint::StrokeFill => "stroke_fill",
    }
}

fn parse_figure_paint(value: &str) -> Result<CoreFigurePaint, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "fill" => Ok(CoreFigurePaint::Fill),
        "stroke" => Ok(CoreFigurePaint::Stroke),
        "stroke_fill" => Ok(CoreFigurePaint::StrokeFill),
        _ => Err(JsError::new(&format!(
            "unknown figure paint {value:?} (expected 'fill', 'stroke' or 'stroke_fill')"
        ))),
    }
}

fn path_program_kind(program: &CorePathProgram) -> &'static str {
    match program {
        CorePathProgram::Polygon => "polygon",
        CorePathProgram::Polyline => "polyline",
        CorePathProgram::CurvesPerContour => "curves_per_contour",
        CorePathProgram::LineFromCurrent => "line_from_current",
        CorePathProgram::CurveFromCurrent => "curve_from_current",
        CorePathProgram::MultiContour { .. } => "multi_contour",
        CorePathProgram::Figure { .. } => "figure",
        CorePathProgram::Segments => "segments",
        CorePathProgram::Blit { .. } => "blit",
        CorePathProgram::PolyBezier { .. } => "poly_bezier",
        CorePathProgram::Circular(_) => "circular",
    }
}

/// The drawing program a resolved path run expresses: one value per
/// distinct record sequence a lowering emits.
///
/// `kind` is `"polygon"`, `"polyline"`, `"curves_per_contour"`,
/// `"line_from_current"`, `"curve_from_current"`, `"multi_contour"`,
/// `"figure"`, `"segments"`, `"blit"`, `"poly_bezier"` or `"circular"`.
/// The payload fields are attributes of the matching kind; reading a field
/// the kind does not carry throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct PathProgram {
    pub(crate) inner: CorePathProgram,
}

impl PathProgram {
    pub(crate) fn from_core(inner: CorePathProgram) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl PathProgram {
    /// `PathProgram.polygon()` — one closed contour region.
    pub fn polygon() -> PathProgram {
        Self::from_core(CorePathProgram::Polygon)
    }

    /// `PathProgram.polyline()` — one open contour run.
    pub fn polyline() -> PathProgram {
        Self::from_core(CorePathProgram::Polyline)
    }

    /// `PathProgram.curvesPerContour()` — cubic contours, each drawn after
    /// an explicit current-position move.
    #[wasm_bindgen(js_name = "curvesPerContour")]
    pub fn curves_per_contour() -> PathProgram {
        Self::from_core(CorePathProgram::CurvesPerContour)
    }

    /// `PathProgram.lineFromCurrent()` — a line run continued from the
    /// carried current position.
    #[wasm_bindgen(js_name = "lineFromCurrent")]
    pub fn line_from_current() -> PathProgram {
        Self::from_core(CorePathProgram::LineFromCurrent)
    }

    /// `PathProgram.curveFromCurrent()` — a cubic run continued from the
    /// carried current position.
    #[wasm_bindgen(js_name = "curveFromCurrent")]
    pub fn curve_from_current() -> PathProgram {
        Self::from_core(CorePathProgram::CurveFromCurrent)
    }

    /// `PathProgram.multiContour(closed)` — a multi-contour region run.
    #[wasm_bindgen(js_name = "multiContour")]
    pub fn multi_contour(closed: bool) -> PathProgram {
        Self::from_core(CorePathProgram::MultiContour { closed })
    }

    /// `PathProgram.figure(paint, pending, closedRegions)` — a deferred
    /// figure set painted by a closing action.
    pub fn figure(
        paint: String,
        pending: bool,
        closed_regions: bool,
    ) -> Result<PathProgram, JsError> {
        Ok(Self::from_core(CorePathProgram::Figure {
            paint: parse_figure_paint(&paint)?,
            pending,
            closed_regions,
        }))
    }

    /// `PathProgram.segments()` — absolute segments, each from its own move.
    pub fn segments() -> PathProgram {
        Self::from_core(CorePathProgram::Segments)
    }

    /// `PathProgram.blit(extent)` — a solid rectangle painted directly.
    pub fn blit(extent: &DevicePoint) -> PathProgram {
        Self::from_core(CorePathProgram::Blit {
            extent: extent.inner,
        })
    }

    /// `PathProgram.polyBezier(prefix)` — cubic contours in one poly-cubic
    /// record, after an optional current-position move.
    #[wasm_bindgen(js_name = "polyBezier")]
    pub fn poly_bezier(prefix: Option<DevicePoint>) -> PathProgram {
        Self::from_core(CorePathProgram::PolyBezier {
            prefix: prefix.map(|point| point.inner),
        })
    }

    /// `PathProgram.circular(arcForm)` — a native circular arc form, fully
    /// resolved in device units.
    pub fn circular(arc_form: &ArcForm) -> PathProgram {
        Self::from_core(CorePathProgram::Circular(arc_form.inner))
    }

    /// The program kind.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        path_program_kind(&self.inner).to_string()
    }

    /// The `closed` flag of a `multi_contour` program.
    #[wasm_bindgen(getter)]
    pub fn closed(&self) -> Result<bool, JsError> {
        match &self.inner {
            CorePathProgram::MultiContour { closed } => Ok(*closed),
            _ => Err(absent(path_program_kind(&self.inner), "closed")),
        }
    }

    /// The closing painting action of a `figure` program: `"fill"`,
    /// `"stroke"` or `"stroke_fill"`.
    #[wasm_bindgen(getter)]
    pub fn paint(&self) -> Result<String, JsError> {
        match &self.inner {
            CorePathProgram::Figure { paint, .. } => Ok(figure_paint_name(*paint).to_string()),
            _ => Err(absent(path_program_kind(&self.inner), "paint")),
        }
    }

    /// Whether a `figure` program leaves its figure unpainted.
    #[wasm_bindgen(getter)]
    pub fn pending(&self) -> Result<bool, JsError> {
        match &self.inner {
            CorePathProgram::Figure { pending, .. } => Ok(*pending),
            _ => Err(absent(path_program_kind(&self.inner), "pending")),
        }
    }

    /// Whether a `figure` program carries its contours as one multi-contour
    /// region inside the figure.
    #[wasm_bindgen(getter, js_name = "closedRegions")]
    pub fn closed_regions(&self) -> Result<bool, JsError> {
        match &self.inner {
            CorePathProgram::Figure { closed_regions, .. } => Ok(*closed_regions),
            _ => Err(absent(path_program_kind(&self.inner), "closed_regions")),
        }
    }

    /// The blit `extent` of a `blit` program.
    #[wasm_bindgen(getter)]
    pub fn extent(&self) -> Result<DevicePoint, JsError> {
        match &self.inner {
            CorePathProgram::Blit { extent } => Ok(DevicePoint::from_core(*extent)),
            _ => Err(absent(path_program_kind(&self.inner), "extent")),
        }
    }

    /// The optional current-position `prefix` of a `poly_bezier` program.
    #[wasm_bindgen(getter)]
    pub fn prefix(&self) -> Result<Option<DevicePoint>, JsError> {
        match &self.inner {
            CorePathProgram::PolyBezier { prefix } => Ok(prefix.map(DevicePoint::from_core)),
            _ => Err(absent(path_program_kind(&self.inner), "prefix")),
        }
    }

    /// The `arcForm` of a `circular` program.
    #[wasm_bindgen(getter, js_name = "arcForm")]
    pub fn arc_form(&self) -> Result<ArcForm, JsError> {
        match &self.inner {
            CorePathProgram::Circular(arc_form) => Ok(ArcForm::from_core(*arc_form)),
            _ => Err(absent(path_program_kind(&self.inner), "arc_form")),
        }
    }

    /// Whether `other` is a `PathProgram` with equal values.
    pub fn equals(&self, other: &PathProgram) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this program.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> PathProgram {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "PathProgram(kind={})",
            quoted(path_program_kind(&self.inner))
        )
    }
}

fn arc_kind_name(kind: CoreArcKind) -> &'static str {
    match kind {
        CoreArcKind::Arc => "arc",
        CoreArcKind::Chord => "chord",
        CoreArcKind::Pie => "pie",
    }
}

fn parse_arc_kind(value: &str) -> Result<CoreArcKind, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "arc" => Ok(CoreArcKind::Arc),
        "chord" => Ok(CoreArcKind::Chord),
        "pie" => Ok(CoreArcKind::Pie),
        _ => Err(JsError::new(&format!(
            "unknown arc kind {value:?} (expected 'arc', 'chord' or 'pie')"
        ))),
    }
}

/// A native circular arc form, resolved in device units.
#[wasm_bindgen]
#[derive(Clone)]
pub struct ArcForm {
    pub(crate) inner: CoreArcForm,
}

impl ArcForm {
    pub(crate) fn from_core(inner: CoreArcForm) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl ArcForm {
    /// A native circular arc form: the arc `kind` (`"arc"`, `"chord"` or
    /// `"pie"`), the sweep `clockwise` flag, the entry and exit moves
    /// (`prefix`, `finish`), the device-space `arcBox`, and the endpoint
    /// radials (`start`, `end`).
    #[wasm_bindgen(constructor)]
    pub fn new(
        kind: String,
        clockwise: bool,
        prefix: &DevicePoint,
        finish: &DevicePoint,
        arc_box: &DeviceRect,
        start: &DevicePoint,
        end: &DevicePoint,
    ) -> Result<ArcForm, JsError> {
        Ok(Self::from_core(CoreArcForm {
            kind: parse_arc_kind(&kind)?,
            clockwise,
            prefix: prefix.inner,
            finish: finish.inner,
            arc_box: arc_box.inner,
            start: start.inner,
            end: end.inner,
        }))
    }

    /// The arc family: `"arc"`, `"chord"` or `"pie"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        arc_kind_name(self.inner.kind).to_string()
    }

    /// Whether the sweep runs clockwise.
    #[wasm_bindgen(getter)]
    pub fn clockwise(&self) -> bool {
        self.inner.clockwise
    }

    #[wasm_bindgen(getter)]
    pub fn prefix(&self) -> DevicePoint {
        DevicePoint::from_core(self.inner.prefix)
    }

    #[wasm_bindgen(getter)]
    pub fn finish(&self) -> DevicePoint {
        DevicePoint::from_core(self.inner.finish)
    }

    #[wasm_bindgen(getter, js_name = "arcBox")]
    pub fn arc_box(&self) -> DeviceRect {
        DeviceRect::from_core(self.inner.arc_box)
    }

    #[wasm_bindgen(getter)]
    pub fn start(&self) -> DevicePoint {
        DevicePoint::from_core(self.inner.start)
    }

    #[wasm_bindgen(getter)]
    pub fn end(&self) -> DevicePoint {
        DevicePoint::from_core(self.inner.end)
    }

    /// Whether `other` is an `ArcForm` with equal values.
    pub fn equals(&self, other: &ArcForm) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this arc form.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> ArcForm {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "ArcForm(kind={}, clockwise={})",
            quoted(arc_kind_name(self.inner.kind)),
            js_bool(self.inner.clockwise)
        )
    }
}

/// Path geometry plus its authoring arrangement and, when resolved, the
/// drawing program the geometry expresses.
#[wasm_bindgen]
#[derive(Clone)]
pub struct PathDraw {
    pub(crate) inner: CorePathDraw,
}

#[wasm_bindgen]
impl PathDraw {
    /// A drawn path: its `geometry` and the optional drawing `program`.
    #[wasm_bindgen(constructor)]
    pub fn new(geometry: &PathGeometry, program: Option<PathProgram>) -> PathDraw {
        Self {
            inner: CorePathDraw {
                geometry: geometry.inner.clone(),
                program: program.map(|program| program.inner),
            },
        }
    }

    #[wasm_bindgen(getter)]
    pub fn geometry(&self) -> PathGeometry {
        PathGeometry::from_core(self.inner.geometry.clone())
    }

    #[wasm_bindgen(getter)]
    pub fn program(&self) -> Option<PathProgram> {
        self.inner.program.map(PathProgram::from_core)
    }

    /// Whether `other` is a `PathDraw` with equal values.
    pub fn equals(&self, other: &PathDraw) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this path draw.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> PathDraw {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "PathDraw(segments={}, program={})",
            self.inner.geometry.segments.len(),
            js_bool(self.inner.program.is_some())
        )
    }
}

fn image_arrangement_kind(arrangement: &CoreImageArrangement) -> &'static str {
    match arrangement {
        CoreImageArrangement::Calibrated { .. } => "calibrated",
        CoreImageArrangement::Placed { .. } => "placed",
        CoreImageArrangement::BodyBounds { .. } => "body_bounds",
        CoreImageArrangement::Device { .. } => "device",
    }
}

/// A placed embedded image: the raster payload plus its resolved placement.
///
/// The Rust `ImageArrangement` is flattened into this class: `kind` is
/// `"calibrated"`, `"placed"`, `"body_bounds"` or `"device"`. The placement
/// fields are attributes of the matching kind; reading a field the kind
/// does not carry throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct ImageDraw {
    pub(crate) inner: CoreImageDraw,
}

#[wasm_bindgen]
impl ImageDraw {
    /// `ImageDraw.calibrated(raster, width, height, x, y)` — the calibrated
    /// family: `width`, `height`, `x`, `y` in mapped output units.
    pub fn calibrated(raster: &Raster, width: f64, height: f64, x: f64, y: f64) -> ImageDraw {
        Self {
            inner: CoreImageDraw {
                raster: raster.inner.clone(),
                arrangement: CoreImageArrangement::Calibrated {
                    width,
                    height,
                    x,
                    y,
                },
            },
        }
    }

    /// `ImageDraw.placed(raster, x, y, width, height)` — the placed family:
    /// `x`, `y`, `width`, `height` as authored floats.
    pub fn placed(raster: &Raster, x: f64, y: f64, width: f64, height: f64) -> ImageDraw {
        Self {
            inner: CoreImageDraw {
                raster: raster.inner.clone(),
                arrangement: CoreImageArrangement::Placed {
                    x,
                    y,
                    width,
                    height,
                },
            },
        }
    }

    /// `ImageDraw.bodyBounds(raster, x, y, width, height)` — the
    /// region-bounds family: integer `x`/`width`/`height` from the carried
    /// region, and the float mapped `y`.
    #[wasm_bindgen(js_name = "bodyBounds")]
    pub fn body_bounds(
        raster: &Raster,
        x: f64,
        y: f64,
        width: f64,
        height: f64,
    ) -> Result<ImageDraw, JsError> {
        Ok(Self {
            inner: CoreImageDraw {
                raster: raster.inner.clone(),
                arrangement: CoreImageArrangement::BodyBounds {
                    x: to_i64(x, "x")?,
                    y,
                    width: to_i64(width, "width")?,
                    height: to_i64(height, "height")?,
                },
            },
        })
    }

    /// `ImageDraw.device(raster, bounds, destination, extent)` — the
    /// device-resolved family: the source rectangle, destination point, and
    /// destination extent, all final device values.
    pub fn device(
        raster: &Raster,
        bounds: &DeviceRect,
        destination: &DevicePoint,
        extent: &DevicePoint,
    ) -> ImageDraw {
        Self {
            inner: CoreImageDraw {
                raster: raster.inner.clone(),
                arrangement: CoreImageArrangement::Device {
                    bounds: bounds.inner,
                    destination: destination.inner,
                    extent: extent.inner,
                },
            },
        }
    }

    /// The image placement family: `"calibrated"`, `"placed"`,
    /// `"body_bounds"` or `"device"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        image_arrangement_kind(&self.inner.arrangement).to_string()
    }

    /// The raster payload and format.
    #[wasm_bindgen(getter)]
    pub fn raster(&self) -> Raster {
        Raster::from_core(self.inner.raster.clone())
    }

    /// `x` of `calibrated`, `placed` and `body_bounds`.
    #[wasm_bindgen(getter)]
    pub fn x(&self) -> Result<f64, JsError> {
        match &self.inner.arrangement {
            CoreImageArrangement::Calibrated { x, .. } | CoreImageArrangement::Placed { x, .. } => {
                Ok(*x)
            }
            CoreImageArrangement::BodyBounds { x, .. } => Ok(*x as f64),
            CoreImageArrangement::Device { .. } => {
                Err(absent(image_arrangement_kind(&self.inner.arrangement), "x"))
            }
        }
    }

    /// `y` of `calibrated`, `placed` and `body_bounds`.
    #[wasm_bindgen(getter)]
    pub fn y(&self) -> Result<f64, JsError> {
        match &self.inner.arrangement {
            CoreImageArrangement::Calibrated { y, .. } | CoreImageArrangement::Placed { y, .. } => {
                Ok(*y)
            }
            CoreImageArrangement::BodyBounds { y, .. } => Ok(*y),
            CoreImageArrangement::Device { .. } => {
                Err(absent(image_arrangement_kind(&self.inner.arrangement), "y"))
            }
        }
    }

    /// `width` of `calibrated`, `placed` and `body_bounds`.
    #[wasm_bindgen(getter)]
    pub fn width(&self) -> Result<f64, JsError> {
        match &self.inner.arrangement {
            CoreImageArrangement::Calibrated { width, .. }
            | CoreImageArrangement::Placed { width, .. } => Ok(*width),
            CoreImageArrangement::BodyBounds { width, .. } => Ok(*width as f64),
            CoreImageArrangement::Device { .. } => Err(absent(
                image_arrangement_kind(&self.inner.arrangement),
                "width",
            )),
        }
    }

    /// `height` of `calibrated`, `placed` and `body_bounds`.
    #[wasm_bindgen(getter)]
    pub fn height(&self) -> Result<f64, JsError> {
        match &self.inner.arrangement {
            CoreImageArrangement::Calibrated { height, .. }
            | CoreImageArrangement::Placed { height, .. } => Ok(*height),
            CoreImageArrangement::BodyBounds { height, .. } => Ok(*height as f64),
            CoreImageArrangement::Device { .. } => Err(absent(
                image_arrangement_kind(&self.inner.arrangement),
                "height",
            )),
        }
    }

    /// The source `bounds` of a `device` placement.
    #[wasm_bindgen(getter)]
    pub fn bounds(&self) -> Result<DeviceRect, JsError> {
        match &self.inner.arrangement {
            CoreImageArrangement::Device { bounds, .. } => Ok(DeviceRect::from_core(*bounds)),
            _ => Err(absent(
                image_arrangement_kind(&self.inner.arrangement),
                "bounds",
            )),
        }
    }

    /// The `destination` point of a `device` placement.
    #[wasm_bindgen(getter)]
    pub fn destination(&self) -> Result<DevicePoint, JsError> {
        match &self.inner.arrangement {
            CoreImageArrangement::Device { destination, .. } => {
                Ok(DevicePoint::from_core(*destination))
            }
            _ => Err(absent(
                image_arrangement_kind(&self.inner.arrangement),
                "destination",
            )),
        }
    }

    /// The `extent` of a `device` placement.
    #[wasm_bindgen(getter)]
    pub fn extent(&self) -> Result<DevicePoint, JsError> {
        match &self.inner.arrangement {
            CoreImageArrangement::Device { extent, .. } => Ok(DevicePoint::from_core(*extent)),
            _ => Err(absent(
                image_arrangement_kind(&self.inner.arrangement),
                "extent",
            )),
        }
    }

    /// Whether `other` is an `ImageDraw` with equal values.
    pub fn equals(&self, other: &ImageDraw) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this image draw.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> ImageDraw {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "ImageDraw(kind={})",
            quoted(image_arrangement_kind(&self.inner.arrangement))
        )
    }
}

fn draw_body_kind(body: &CoreDrawBody) -> &'static str {
    match body {
        CoreDrawBody::Shape(_) => "shape",
        CoreDrawBody::Path(_) => "path",
        CoreDrawBody::Text(_) => "text",
        CoreDrawBody::Image(_) => "image",
        CoreDrawBody::BareRect(_) => "bare_rect",
    }
}

/// The drawn geometry of a run: `"shape"`, `"path"`, `"text"`, `"image"` or
/// `"bare_rect"`.
///
/// The payload fields are attributes of the matching kind; reading a field
/// the kind does not carry throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct DrawBody {
    pub(crate) inner: CoreDrawBody,
}

#[wasm_bindgen]
impl DrawBody {
    /// `DrawBody.fromShape(shape)` — a drawn shape body.
    #[wasm_bindgen(js_name = "fromShape")]
    pub fn from_shape(shape: &ShapeDraw) -> DrawBody {
        Self {
            inner: CoreDrawBody::Shape(shape.inner.clone()),
        }
    }

    /// `DrawBody.fromPath(path)` — a drawn path body.
    #[wasm_bindgen(js_name = "fromPath")]
    pub fn from_path(path: &PathDraw) -> DrawBody {
        Self {
            inner: CoreDrawBody::Path(path.inner.clone()),
        }
    }

    /// `DrawBody.fromText(text)` — a drawn text body.
    #[wasm_bindgen(js_name = "fromText")]
    pub fn from_text(text: &TextDraw) -> DrawBody {
        Self {
            inner: CoreDrawBody::Text(text.inner.clone()),
        }
    }

    /// `DrawBody.fromImage(image)` — a placed embedded image body.
    #[wasm_bindgen(js_name = "fromImage")]
    pub fn from_image(image: &ImageDraw) -> DrawBody {
        Self {
            inner: CoreDrawBody::Image(image.inner.clone()),
        }
    }

    /// `DrawBody.fromBareRect(rect)` — a provenance bare-rectangle body.
    #[wasm_bindgen(js_name = "fromBareRect")]
    pub fn from_bare_rect(rect: &BareRect) -> DrawBody {
        Self {
            inner: CoreDrawBody::BareRect(rect.inner.clone()),
        }
    }

    /// The body kind.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        draw_body_kind(&self.inner).to_string()
    }

    /// The `shape` of a `shape` body.
    #[wasm_bindgen(getter)]
    pub fn shape(&self) -> Result<ShapeDraw, JsError> {
        match &self.inner {
            CoreDrawBody::Shape(shape) => Ok(ShapeDraw::from_core(shape.clone())),
            _ => Err(absent(draw_body_kind(&self.inner), "shape")),
        }
    }

    /// The `path` of a `path` body.
    #[wasm_bindgen(getter)]
    pub fn path(&self) -> Result<PathDraw, JsError> {
        match &self.inner {
            CoreDrawBody::Path(path) => Ok(PathDraw {
                inner: path.clone(),
            }),
            _ => Err(absent(draw_body_kind(&self.inner), "path")),
        }
    }

    /// The `text` run of a `text` body.
    #[wasm_bindgen(getter)]
    pub fn text(&self) -> Result<TextDraw, JsError> {
        match &self.inner {
            CoreDrawBody::Text(text) => Ok(TextDraw {
                inner: text.clone(),
            }),
            _ => Err(absent(draw_body_kind(&self.inner), "text")),
        }
    }

    /// The `image` draw of an `image` body.
    #[wasm_bindgen(getter)]
    pub fn image(&self) -> Result<ImageDraw, JsError> {
        match &self.inner {
            CoreDrawBody::Image(image) => Ok(ImageDraw {
                inner: image.clone(),
            }),
            _ => Err(absent(draw_body_kind(&self.inner), "image")),
        }
    }

    /// The provenance `bareRect` of a `bare_rect` body.
    #[wasm_bindgen(getter, js_name = "bareRect")]
    pub fn bare_rect(&self) -> Result<BareRect, JsError> {
        match &self.inner {
            CoreDrawBody::BareRect(rect) => Ok(BareRect::from_core(rect.clone())),
            _ => Err(absent(draw_body_kind(&self.inner), "bare_rect")),
        }
    }

    /// Whether `other` is a `DrawBody` with equal values.
    pub fn equals(&self, other: &DrawBody) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this body.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> DrawBody {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("DrawBody(kind={})", quoted(draw_body_kind(&self.inner)))
    }
}

/// A drawn run: geometry, paint and the authoring arrangement, plus the
/// run's resolved lowering facts (origin, scale override, clip bracket,
/// clip join, world transform, provenance, and device paint).
///
/// The constructor defaults are the Rust `Draw::default()`: an empty paint,
/// the `region_fill_first` arrangement, a zero-size rectangle shape, and
/// every optional fact absent.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Draw {
    pub(crate) inner: CoreDraw,
}

#[wasm_bindgen]
impl Draw {
    /// A drawn run from its paint, arrangement, body, and optional lowering
    /// facts.
    #[wasm_bindgen(constructor)]
    pub fn new(
        paint: Option<PathPaint>,
        arrangement: Option<Arrangement>,
        body: Option<DrawBody>,
        origin: Option<DevicePoint>,
        scale: Option<f64>,
        clip_bracket: Option<DeviceRect>,
        clip_join: bool,
        world_transform: Option<Matrix>,
        provenance: Option<Provenance>,
        device_paint: Option<DevicePaint>,
    ) -> Result<Draw, JsError> {
        let default = CoreDraw::default();
        let scale = match scale {
            Some(value) => Some(to_u64(value, "scale")?),
            None => None,
        };
        Ok(Self {
            inner: CoreDraw {
                paint: paint.map(|paint| paint.inner).unwrap_or(default.paint),
                arrangement: arrangement
                    .map(|arrangement| arrangement.inner)
                    .unwrap_or(default.arrangement),
                body: body.map(|body| body.inner).unwrap_or(default.body),
                origin: origin.map(|origin| origin.inner),
                scale,
                clip_bracket: clip_bracket.map(|rect| rect.inner),
                clip_join,
                world_transform: world_transform.map(|matrix| matrix.inner),
                provenance: provenance.map(|provenance| provenance.inner),
                device_paint: device_paint.map(|paint| paint.inner),
            },
        })
    }

    /// The run's paint: fill, stroke and clip reference.
    #[wasm_bindgen(getter)]
    pub fn paint(&self) -> PathPaint {
        PathPaint {
            inner: self.inner.paint.clone(),
        }
    }

    /// How the paint attaches to the geometry.
    #[wasm_bindgen(getter)]
    pub fn arrangement(&self) -> Arrangement {
        Arrangement::from_core(self.inner.arrangement)
    }

    /// The drawn geometry.
    #[wasm_bindgen(getter)]
    pub fn body(&self) -> DrawBody {
        DrawBody {
            inner: self.inner.body.clone(),
        }
    }

    /// The device-space local origin the run's coordinates are relative to.
    #[wasm_bindgen(getter)]
    pub fn origin(&self) -> Option<DevicePoint> {
        self.inner.origin.map(DevicePoint::from_core)
    }

    /// The run's device-unit scale override, if any.
    #[wasm_bindgen(getter)]
    pub fn scale(&self) -> Option<f64> {
        self.inner.scale.map(|scale| scale as f64)
    }

    /// The rectangular clip bracket wrapped around this run alone, if any.
    #[wasm_bindgen(getter, js_name = "clipBracket")]
    pub fn clip_bracket(&self) -> Option<DeviceRect> {
        self.inner.clip_bracket.map(DeviceRect::from_core)
    }

    /// Whether the run joins the previous run's clip bracket.
    #[wasm_bindgen(getter, js_name = "clipJoin")]
    pub fn clip_join(&self) -> bool {
        self.inner.clip_join
    }

    /// The world transform the run applies to its own geometry, if any.
    #[wasm_bindgen(getter, js_name = "worldTransform")]
    pub fn world_transform(&self) -> Option<Matrix> {
        self.inner.world_transform.map(Matrix::from_core)
    }

    /// The run's carried provenance payload, if any.
    #[wasm_bindgen(getter)]
    pub fn provenance(&self) -> Option<Provenance> {
        self.inner.provenance.clone().map(Provenance::from_core)
    }

    /// The run's resolved device paint, if any.
    #[wasm_bindgen(getter, js_name = "devicePaint")]
    pub fn device_paint(&self) -> Option<DevicePaint> {
        self.inner.device_paint.clone().map(DevicePaint::from_core)
    }

    /// Whether `other` is a `Draw` with equal values.
    pub fn equals(&self, other: &Draw) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this drawn run.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Draw {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("Draw(body={})", quoted(draw_body_kind(&self.inner.body)))
    }
}

/// One display-list item.
///
/// `kind` is `"group_open"`, `"group_close"`, `"state_push"`, `"state_pop"`,
/// `"define_clip"`, `"define_raster_pattern"`, `"define_hatch_pattern"`,
/// `"clip_rectangle"`, `"clip_reset"`, `"clip_from_path"` or `"draw"`. The
/// payload fields are attributes of the matching kind; reading a field the
/// kind does not carry throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Item {
    pub(crate) inner: CoreItem,
}

impl Item {
    pub(crate) fn from_core(inner: CoreItem) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Item {
    /// `Item.groupOpen(transform)` — open a transform group; all content
    /// until the matching `groupClose()` is transformed.
    #[wasm_bindgen(js_name = "groupOpen")]
    pub fn group_open(transform: &Matrix) -> Item {
        Self::from_core(CoreItem::GroupOpen {
            transform: transform.inner,
        })
    }

    /// `Item.groupClose()` — close the innermost open transform group.
    #[wasm_bindgen(js_name = "groupClose")]
    pub fn group_close() -> Item {
        Self::from_core(CoreItem::GroupClose)
    }

    /// `Item.statePush()` — push the canvas state (no transform change).
    #[wasm_bindgen(js_name = "statePush")]
    pub fn state_push() -> Item {
        Self::from_core(CoreItem::StatePush)
    }

    /// `Item.statePop()` — pop the innermost pushed canvas state.
    #[wasm_bindgen(js_name = "statePop")]
    pub fn state_pop() -> Item {
        Self::from_core(CoreItem::StatePop)
    }

    /// `Item.defineClip(clip)` — define a clip: an id plus the clip shape.
    #[wasm_bindgen(js_name = "defineClip")]
    pub fn define_clip(clip: &ClipDef) -> Item {
        Self::from_core(CoreItem::DefineClip(clip.inner.clone()))
    }

    /// `Item.defineRasterPattern(pattern)` — define a raster pattern.
    #[wasm_bindgen(js_name = "defineRasterPattern")]
    pub fn define_raster_pattern(pattern: &RasterPatternDef) -> Item {
        Self::from_core(CoreItem::DefineRasterPattern(pattern.inner.clone()))
    }

    /// `Item.defineHatchPattern(pattern)` — define a hatch pattern.
    #[wasm_bindgen(js_name = "defineHatchPattern")]
    pub fn define_hatch_pattern(pattern: &HatchPatternDef) -> Item {
        Self::from_core(CoreItem::DefineHatchPattern(pattern.inner.clone()))
    }

    /// `Item.clipRectangle(rect)` — intersect the canvas clip with a
    /// device-space rectangle.
    #[wasm_bindgen(js_name = "clipRectangle")]
    pub fn clip_rectangle(rect: &DeviceRect) -> Item {
        Self::from_core(CoreItem::ClipRectangle(rect.inner))
    }

    /// `Item.clipReset()` — reset the canvas clip to the default region.
    #[wasm_bindgen(js_name = "clipReset")]
    pub fn clip_reset() -> Item {
        Self::from_core(CoreItem::ClipReset)
    }

    /// `Item.clipFromPath()` — select the current drawing path as the canvas
    /// clip.
    #[wasm_bindgen(js_name = "clipFromPath")]
    pub fn clip_from_path() -> Item {
        Self::from_core(CoreItem::ClipFromPath)
    }

    /// `Item.fromDraw(draw)` — a drawn run (the Rust `Item::Draw`).
    #[wasm_bindgen(js_name = "fromDraw")]
    pub fn from_draw(draw: &Draw) -> Item {
        Self::from_core(CoreItem::Draw(draw.inner.clone()))
    }

    /// The item kind.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        match &self.inner {
            CoreItem::GroupOpen { .. } => "group_open",
            CoreItem::GroupClose => "group_close",
            CoreItem::StatePush => "state_push",
            CoreItem::StatePop => "state_pop",
            CoreItem::DefineClip(_) => "define_clip",
            CoreItem::DefineRasterPattern(_) => "define_raster_pattern",
            CoreItem::DefineHatchPattern(_) => "define_hatch_pattern",
            CoreItem::ClipRectangle(_) => "clip_rectangle",
            CoreItem::ClipReset => "clip_reset",
            CoreItem::ClipFromPath => "clip_from_path",
            CoreItem::Draw(_) => "draw",
        }
        .to_string()
    }

    /// The `transform` of a `group_open` item.
    #[wasm_bindgen(getter)]
    pub fn transform(&self) -> Result<Matrix, JsError> {
        match &self.inner {
            CoreItem::GroupOpen { transform } => Ok(Matrix::from_core(*transform)),
            _ => Err(absent(&self.kind(), "transform")),
        }
    }

    /// The clip definition of a `define_clip` item.
    #[wasm_bindgen(getter)]
    pub fn clip(&self) -> Result<ClipDef, JsError> {
        match &self.inner {
            CoreItem::DefineClip(clip) => Ok(ClipDef {
                inner: clip.clone(),
            }),
            _ => Err(absent(&self.kind(), "clip")),
        }
    }

    /// The raster pattern definition of a `define_raster_pattern` item.
    #[wasm_bindgen(getter, js_name = "rasterPattern")]
    pub fn raster_pattern(&self) -> Result<RasterPatternDef, JsError> {
        match &self.inner {
            CoreItem::DefineRasterPattern(pattern) => Ok(RasterPatternDef {
                inner: pattern.clone(),
            }),
            _ => Err(absent(&self.kind(), "raster_pattern")),
        }
    }

    /// The hatch pattern definition of a `define_hatch_pattern` item.
    #[wasm_bindgen(getter, js_name = "hatchPattern")]
    pub fn hatch_pattern(&self) -> Result<HatchPatternDef, JsError> {
        match &self.inner {
            CoreItem::DefineHatchPattern(pattern) => Ok(HatchPatternDef {
                inner: pattern.clone(),
            }),
            _ => Err(absent(&self.kind(), "hatch_pattern")),
        }
    }

    /// The device rectangle of a `clip_rectangle` item.
    #[wasm_bindgen(getter)]
    pub fn rect(&self) -> Result<DeviceRect, JsError> {
        match &self.inner {
            CoreItem::ClipRectangle(rect) => Ok(DeviceRect::from_core(*rect)),
            _ => Err(absent(&self.kind(), "rect")),
        }
    }

    /// The drawn run of a `draw` item.
    #[wasm_bindgen(getter)]
    pub fn draw(&self) -> Result<Draw, JsError> {
        match &self.inner {
            CoreItem::Draw(draw) => Ok(Draw {
                inner: draw.clone(),
            }),
            _ => Err(absent(&self.kind(), "draw")),
        }
    }

    /// Whether `other` is an `Item` with equal values.
    pub fn equals(&self, other: &Item) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this item.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Item {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("Item(kind={})", quoted(&self.kind()))
    }
}

/// The drawing: canvas plus ordered display list.
///
/// Mutable: `push(item)` and `extend(items)` append display-list items (the
/// Rust `Drawing::items` vector). `items` returns fresh copies of the
/// current items.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Drawing {
    pub(crate) inner: CoreDrawing,
}

#[wasm_bindgen]
impl Drawing {
    /// A drawing on the given `canvas`, with the given display-list `items`.
    #[wasm_bindgen(constructor)]
    pub fn new(canvas: &Canvas, items: Vec<Item>) -> Drawing {
        let mut inner = CoreDrawing::new(canvas.inner.clone());
        inner.items = items.into_iter().map(|item| item.inner).collect();
        Self { inner }
    }

    /// The drawing canvas: output dimensions and the preamble anchor.
    #[wasm_bindgen(getter)]
    pub fn canvas(&self) -> Canvas {
        Canvas {
            inner: self.inner.canvas.clone(),
        }
    }

    /// The ordered display list: transform groups, definitions, clips and
    /// drawn runs.
    #[wasm_bindgen(getter)]
    pub fn items(&self) -> Vec<Item> {
        self.inner
            .items
            .iter()
            .cloned()
            .map(Item::from_core)
            .collect()
    }

    /// Append one display-list item.
    pub fn push(&mut self, item: &Item) {
        self.inner.items.push(item.inner.clone());
    }

    /// Append several display-list items.
    pub fn extend(&mut self, items: Vec<Item>) {
        self.inner
            .items
            .extend(items.into_iter().map(|item| item.inner));
    }

    /// The number of display-list items.
    #[wasm_bindgen(js_name = "len")]
    pub fn len_js(&self) -> u32 {
        self.inner.items.len() as u32
    }

    /// Whether `other` is a `Drawing` with equal canvas and items.
    pub fn equals(&self, other: &Drawing) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this drawing.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Drawing {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "Drawing(canvas=Canvas(width={:?}, height={:?}), items={})",
            self.inner.canvas.width,
            self.inner.canvas.height,
            self.inner.items.len()
        )
    }
}
