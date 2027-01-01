//! wasm-bindgen wrappers for the Drawing Model painting vocabulary: colours,
//! fills, strokes, gradients, resolved device paint, and the arrangement a
//! drawn shape's paint attaches to its geometry with.

use eikogram::{
    Arrangement as CoreArrangement, Color as CoreColor, Dash as CoreDash,
    DeviceBrush as CoreDeviceBrush, DevicePaint as CoreDevicePaint, DevicePen as CoreDevicePen,
    Fill as CoreFill, FillStyle as CoreFillStyle, Gradient as CoreGradient,
    GradientKind as CoreGradientKind, GradientPoint as CoreGradientPoint,
    GradientSpread as CoreGradientSpread, GradientStop as CoreGradientStop,
    GradientUnits as CoreGradientUnits, LineCap as CoreLineCap, LineJoin as CoreLineJoin,
    PathPaint as CorePathPaint, Stroke as CoreStroke, Width as CoreWidth,
};
use wasm_bindgen::prelude::*;

use crate::drawing::DevicePoint;
use crate::geometry::Matrix;
use crate::{absent, js_bool, opt_float, quoted, to_i64, to_u32, to_u8};

/// An opaque sRGB colour carried channel-wise. Alpha is carried by the
/// paint (the fill's, stroke's, or gradient stop's opacity), never by the
/// colour.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Color {
    pub(crate) inner: CoreColor,
}

impl Color {
    pub(crate) fn from_core(inner: CoreColor) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Color {
    /// Build a colour from its `red`, `green` and `blue` channels (0-255).
    #[wasm_bindgen(constructor)]
    pub fn new(red: f64, green: f64, blue: f64) -> Result<Color, JsError> {
        Ok(Self {
            inner: CoreColor::new(
                to_u8(red, "colour component red")?,
                to_u8(green, "colour component green")?,
                to_u8(blue, "colour component blue")?,
            ),
        })
    }

    /// `Color.black()` — `(0, 0, 0)`.
    pub fn black() -> Color {
        Self::from_core(CoreColor::black())
    }

    /// `Color.white()` — `(255, 255, 255)`.
    pub fn white() -> Color {
        Self::from_core(CoreColor::white())
    }

    /// The red channel (0-255).
    #[wasm_bindgen(getter)]
    pub fn red(&self) -> u8 {
        self.inner.red
    }

    /// The green channel (0-255).
    #[wasm_bindgen(getter)]
    pub fn green(&self) -> u8 {
        self.inner.green
    }

    /// The blue channel (0-255).
    #[wasm_bindgen(getter)]
    pub fn blue(&self) -> u8 {
        self.inner.blue
    }

    /// Whether `other` is a `Color` with equal channels.
    pub fn equals(&self, other: &Color) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this colour.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Color {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "Color(red={}, green={}, blue={})",
            self.inner.red, self.inner.green, self.inner.blue
        )
    }
}

/// A 2D point in a gradient's coordinate space (units carried by the
/// gradient).
#[wasm_bindgen]
#[derive(Clone)]
pub struct GradientPoint {
    pub(crate) inner: CoreGradientPoint,
}

impl GradientPoint {
    pub(crate) fn from_core(inner: CoreGradientPoint) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl GradientPoint {
    /// Build a gradient coordinate-space point.
    #[wasm_bindgen(constructor)]
    pub fn new(x: f64, y: f64) -> GradientPoint {
        Self {
            inner: CoreGradientPoint::new(x, y),
        }
    }

    /// The x coordinate.
    #[wasm_bindgen(getter)]
    pub fn x(&self) -> f64 {
        self.inner.x
    }

    /// The y coordinate.
    #[wasm_bindgen(getter)]
    pub fn y(&self) -> f64 {
        self.inner.y
    }

    /// Whether `other` is a `GradientPoint` with equal coordinates.
    pub fn equals(&self, other: &GradientPoint) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this point.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> GradientPoint {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("GradientPoint(x={:?}, y={:?})", self.inner.x, self.inner.y)
    }
}

/// One gradient colour stop: a position along the gradient (`0.0..=1.0`)
/// and the stop's colour with its alpha (`0.0..=1.0`, `1.0` fully opaque).
#[wasm_bindgen]
#[derive(Clone)]
pub struct GradientStop {
    pub(crate) inner: CoreGradientStop,
}

impl GradientStop {
    pub(crate) fn from_core(inner: CoreGradientStop) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl GradientStop {
    /// A stop at the given offset, colour, and alpha (alpha defaults to
    /// `1.0`, fully opaque in the TypeScript wrapper).
    #[wasm_bindgen(constructor)]
    pub fn new(offset: f64, color: &Color, alpha: f32) -> GradientStop {
        Self {
            inner: CoreGradientStop::new(offset, color.inner, alpha),
        }
    }

    /// `GradientStop.opaque(offset, color)` — an opaque stop at the given
    /// offset.
    pub fn opaque(offset: f64, color: &Color) -> GradientStop {
        Self {
            inner: CoreGradientStop::opaque(offset, color.inner),
        }
    }

    /// The stop position along the gradient (`0.0..=1.0`).
    #[wasm_bindgen(getter)]
    pub fn offset(&self) -> f64 {
        self.inner.offset
    }

    /// The stop colour.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Color {
        Color::from_core(self.inner.color)
    }

    /// The stop alpha (`0.0..=1.0`).
    #[wasm_bindgen(getter)]
    pub fn alpha(&self) -> f32 {
        self.inner.alpha
    }

    /// Whether `other` is a `GradientStop` with equal values.
    pub fn equals(&self, other: &GradientStop) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this stop.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> GradientStop {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "GradientStop(offset={:?}, color=Color(red={}, green={}, blue={}), alpha={:?})",
            self.inner.offset,
            self.inner.color.red,
            self.inner.color.green,
            self.inner.color.blue,
            self.inner.alpha
        )
    }
}

fn gradient_units_name(units: CoreGradientUnits) -> &'static str {
    match units {
        CoreGradientUnits::ObjectBoundingBox => "object_bounding_box",
        CoreGradientUnits::UserSpaceOnUse => "user_space_on_use",
    }
}

fn parse_gradient_units(value: &str) -> Result<CoreGradientUnits, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "object_bounding_box" => Ok(CoreGradientUnits::ObjectBoundingBox),
        "user_space_on_use" => Ok(CoreGradientUnits::UserSpaceOnUse),
        _ => Err(JsError::new(&format!(
            "unknown gradient units {value:?} (expected 'object_bounding_box' or 'user_space_on_use')"
        ))),
    }
}

fn gradient_spread_name(spread: CoreGradientSpread) -> &'static str {
    match spread {
        CoreGradientSpread::Pad => "pad",
        CoreGradientSpread::Reflect => "reflect",
        CoreGradientSpread::Repeat => "repeat",
    }
}

fn parse_gradient_spread(value: &str) -> Result<CoreGradientSpread, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "pad" => Ok(CoreGradientSpread::Pad),
        "reflect" => Ok(CoreGradientSpread::Reflect),
        "repeat" => Ok(CoreGradientSpread::Repeat),
        _ => Err(JsError::new(&format!(
            "unknown gradient spread {value:?} (expected 'pad', 'reflect' or 'repeat')"
        ))),
    }
}

fn gradient_kind_name(kind: &CoreGradientKind) -> &'static str {
    match kind {
        CoreGradientKind::Linear { .. } => "linear",
        CoreGradientKind::Radial { .. } => "radial",
    }
}

/// A gradient fill: the geometry, the coordinate units, the spread rule, an
/// optional coordinate transform, and the ordered colour stops.
///
/// The Rust `GradientKind` geometry is flattened into this class: `kind` is
/// `"linear"` or `"radial"`; `start`/`end` belong to `"linear"`,
/// `center`/`radius`/`focal`/`focalRadius` to `"radial"`. Reading a field
/// the kind does not carry throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Gradient {
    pub(crate) inner: CoreGradient,
}

impl Gradient {
    pub(crate) fn from_core(inner: CoreGradient) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Gradient {
    /// `Gradient.linear(start, end, stops, units, spread, transform)` — a
    /// linear gradient from `start` to `end`.
    pub fn linear(
        start: &GradientPoint,
        end: &GradientPoint,
        stops: Vec<GradientStop>,
        units: String,
        spread: String,
        transform: Option<Matrix>,
    ) -> Result<Gradient, JsError> {
        Ok(Self::from_core(CoreGradient {
            kind: CoreGradientKind::Linear {
                start: start.inner,
                end: end.inner,
            },
            units: parse_gradient_units(&units)?,
            spread: parse_gradient_spread(&spread)?,
            transform: transform.map(|matrix| matrix.inner),
            stops: stops.iter().map(|stop| stop.inner).collect(),
        }))
    }

    /// `Gradient.radial(center, radius, stops, focal, focalRadius, units,
    /// spread, transform)` — a radial gradient with an optional focal
    /// circle.
    pub fn radial(
        center: &GradientPoint,
        radius: f64,
        stops: Vec<GradientStop>,
        focal: Option<GradientPoint>,
        focal_radius: Option<f64>,
        units: String,
        spread: String,
        transform: Option<Matrix>,
    ) -> Result<Gradient, JsError> {
        Ok(Self::from_core(CoreGradient {
            kind: CoreGradientKind::Radial {
                center: center.inner,
                radius,
                focal: focal.map(|point| point.inner),
                focal_radius,
            },
            units: parse_gradient_units(&units)?,
            spread: parse_gradient_spread(&spread)?,
            transform: transform.map(|matrix| matrix.inner),
            stops: stops.iter().map(|stop| stop.inner).collect(),
        }))
    }

    /// The gradient kind: `"linear"` or `"radial"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        gradient_kind_name(&self.inner.kind).to_string()
    }

    /// The linear axis `start` point (of a `"linear"` gradient).
    #[wasm_bindgen(getter)]
    pub fn start(&self) -> Result<GradientPoint, JsError> {
        match &self.inner.kind {
            CoreGradientKind::Linear { start, .. } => Ok(GradientPoint::from_core(*start)),
            CoreGradientKind::Radial { .. } => Err(absent("radial", "start")),
        }
    }

    /// The linear axis `end` point (of a `"linear"` gradient).
    #[wasm_bindgen(getter)]
    pub fn end(&self) -> Result<GradientPoint, JsError> {
        match &self.inner.kind {
            CoreGradientKind::Linear { end, .. } => Ok(GradientPoint::from_core(*end)),
            CoreGradientKind::Radial { .. } => Err(absent("radial", "end")),
        }
    }

    /// The outer circle `center` of a `"radial"` gradient.
    #[wasm_bindgen(getter)]
    pub fn center(&self) -> Result<GradientPoint, JsError> {
        match &self.inner.kind {
            CoreGradientKind::Radial { center, .. } => Ok(GradientPoint::from_core(*center)),
            CoreGradientKind::Linear { .. } => Err(absent("linear", "center")),
        }
    }

    /// The outer circle `radius` of a `"radial"` gradient.
    #[wasm_bindgen(getter)]
    pub fn radius(&self) -> Result<f64, JsError> {
        match &self.inner.kind {
            CoreGradientKind::Radial { radius, .. } => Ok(*radius),
            CoreGradientKind::Linear { .. } => Err(absent("linear", "radius")),
        }
    }

    /// The optional focal circle `focal` point of a `"radial"` gradient.
    #[wasm_bindgen(getter)]
    pub fn focal(&self) -> Result<Option<GradientPoint>, JsError> {
        match &self.inner.kind {
            CoreGradientKind::Radial { focal, .. } => Ok(focal.map(GradientPoint::from_core)),
            CoreGradientKind::Linear { .. } => Err(absent("linear", "focal")),
        }
    }

    /// The optional focal circle `focalRadius` of a `"radial"` gradient.
    #[wasm_bindgen(getter, js_name = "focalRadius")]
    pub fn focal_radius(&self) -> Result<Option<f64>, JsError> {
        match &self.inner.kind {
            CoreGradientKind::Radial { focal_radius, .. } => Ok(*focal_radius),
            CoreGradientKind::Linear { .. } => Err(absent("linear", "focal_radius")),
        }
    }

    /// The coordinate space: `"object_bounding_box"` or
    /// `"user_space_on_use"`.
    #[wasm_bindgen(getter)]
    pub fn units(&self) -> String {
        gradient_units_name(self.inner.units).to_string()
    }

    /// How the gradient behaves outside its span: `"pad"`, `"reflect"` or
    /// `"repeat"`.
    #[wasm_bindgen(getter)]
    pub fn spread(&self) -> String {
        gradient_spread_name(self.inner.spread).to_string()
    }

    /// The coordinate transform applied to the gradient's geometry, if any.
    #[wasm_bindgen(getter)]
    pub fn transform(&self) -> Option<Matrix> {
        self.inner.transform.map(Matrix::from_core)
    }

    /// The ordered colour stops.
    #[wasm_bindgen(getter)]
    pub fn stops(&self) -> Vec<GradientStop> {
        self.inner
            .stops
            .iter()
            .map(|stop| GradientStop::from_core(*stop))
            .collect()
    }

    /// Whether `other` is a `Gradient` with equal values.
    pub fn equals(&self, other: &Gradient) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this gradient.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Gradient {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "Gradient(kind={}, units={}, spread={}, stops={})",
            quoted(gradient_kind_name(&self.inner.kind)),
            quoted(gradient_units_name(self.inner.units)),
            quoted(gradient_spread_name(self.inner.spread)),
            self.inner.stops.len()
        )
    }
}

fn fill_style_kind(style: &CoreFillStyle) -> &'static str {
    match style {
        CoreFillStyle::None => "none",
        CoreFillStyle::Solid { .. } => "solid",
        CoreFillStyle::PatternRef { .. } => "pattern",
        CoreFillStyle::HatchRef { .. } => "hatch",
        CoreFillStyle::Gradient(_) => "gradient",
    }
}

/// A fill style: no paint, a solid colour, a reference to a defined raster
/// or hatch pattern, or a gradient.
///
/// `kind` is `"none"`, `"solid"`, `"pattern"` (the Rust `PatternRef`),
/// `"hatch"` (the Rust `HatchRef`) or `"gradient"`. The payload fields are
/// attributes of the matching kind; reading a field the kind does not carry
/// throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct FillStyle {
    pub(crate) inner: CoreFillStyle,
}

impl FillStyle {
    pub(crate) fn from_core(inner: CoreFillStyle) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl FillStyle {
    /// `FillStyle.none()` — no paint.
    pub fn none() -> FillStyle {
        Self::from_core(CoreFillStyle::None)
    }

    /// `FillStyle.solid(color)` — a solid colour fill.
    pub fn solid(color: &Color) -> FillStyle {
        Self::from_core(CoreFillStyle::Solid { color: color.inner })
    }

    /// `FillStyle.patternRef(id)` — a fill through the raster pattern
    /// definition `id`.
    #[wasm_bindgen(js_name = "patternRef")]
    pub fn pattern_ref(id: String) -> FillStyle {
        Self::from_core(CoreFillStyle::PatternRef { id })
    }

    /// `FillStyle.hatchRef(id)` — a fill through the hatch pattern
    /// definition `id`.
    #[wasm_bindgen(js_name = "hatchRef")]
    pub fn hatch_ref(id: String) -> FillStyle {
        Self::from_core(CoreFillStyle::HatchRef { id })
    }

    /// `FillStyle.fromGradient(gradient)` — a linear or radial gradient fill
    /// (the Rust `FillStyle::Gradient`).
    #[wasm_bindgen(js_name = "fromGradient")]
    pub fn from_gradient(gradient: &Gradient) -> FillStyle {
        Self::from_core(CoreFillStyle::Gradient(gradient.inner.clone()))
    }

    /// The style kind: `"none"`, `"solid"`, `"pattern"`, `"hatch"` or
    /// `"gradient"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        fill_style_kind(&self.inner).to_string()
    }

    /// The `color` of a `"solid"` fill.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Result<Color, JsError> {
        match &self.inner {
            CoreFillStyle::Solid { color } => Ok(Color::from_core(*color)),
            _ => Err(absent(fill_style_kind(&self.inner), "color")),
        }
    }

    /// The pattern definition `id` of a `"pattern"` or `"hatch"` fill.
    #[wasm_bindgen(getter)]
    pub fn id(&self) -> Result<String, JsError> {
        match &self.inner {
            CoreFillStyle::PatternRef { id } | CoreFillStyle::HatchRef { id } => Ok(id.clone()),
            _ => Err(absent(fill_style_kind(&self.inner), "id")),
        }
    }

    /// The `gradient` of a `"gradient"` fill.
    #[wasm_bindgen(getter)]
    pub fn gradient(&self) -> Result<Gradient, JsError> {
        match &self.inner {
            CoreFillStyle::Gradient(gradient) => Ok(Gradient::from_core(gradient.clone())),
            _ => Err(absent(fill_style_kind(&self.inner), "gradient")),
        }
    }

    /// Whether `other` is a `FillStyle` with equal values.
    pub fn equals(&self, other: &FillStyle) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this fill style.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> FillStyle {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("FillStyle(kind={})", quoted(fill_style_kind(&self.inner)))
    }
}

/// A fill: the paint style plus its opacity. The opacity multiplies the
/// style's own alpha (a gradient's stop alpha, or a solid colour's implicit
/// opaque alpha); `1.0` is fully opaque, the default.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Fill {
    pub(crate) inner: CoreFill,
}

impl Fill {
    pub(crate) fn from_core(inner: CoreFill) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Fill {
    /// A fill from its style and opacity (the TypeScript wrapper defaults
    /// the opacity to `1.0`, fully opaque).
    #[wasm_bindgen(constructor)]
    pub fn new(style: &FillStyle, opacity: f32) -> Fill {
        Self::from_core(CoreFill {
            style: style.inner.clone(),
            opacity,
        })
    }

    /// `Fill.none()` — the unfilled fill.
    pub fn none() -> Fill {
        Self::from_core(CoreFill::none())
    }

    /// `Fill.solid(color)` — a solid colour fill.
    pub fn solid(color: &Color) -> Fill {
        Self::from_core(CoreFill::solid(color.inner))
    }

    /// `Fill.fromGradient(gradient)` — a gradient fill (the Rust
    /// `Fill::gradient`).
    #[wasm_bindgen(js_name = "fromGradient")]
    pub fn from_gradient(gradient: &Gradient) -> Fill {
        Self::from_core(CoreFill::gradient(gradient.inner.clone()))
    }

    /// The fill with the given opacity (`0.0..=1.0`); returns a new `Fill`
    /// (the Rust `Fill::with_opacity`).
    #[wasm_bindgen(js_name = "withOpacity")]
    pub fn with_opacity(&self, opacity: f32) -> Fill {
        Self::from_core(self.inner.clone().with_opacity(opacity))
    }

    /// The fill style.
    #[wasm_bindgen(getter)]
    pub fn style(&self) -> FillStyle {
        FillStyle::from_core(self.inner.style.clone())
    }

    /// The fill style kind: `"none"`, `"solid"`, `"pattern"`, `"hatch"` or
    /// `"gradient"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        fill_style_kind(&self.inner.style).to_string()
    }

    /// The `color` of a `"solid"` fill.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Result<Color, JsError> {
        match &self.inner.style {
            CoreFillStyle::Solid { color } => Ok(Color::from_core(*color)),
            _ => Err(absent(fill_style_kind(&self.inner.style), "color")),
        }
    }

    /// The pattern definition `id` of a `"pattern"` or `"hatch"` fill.
    #[wasm_bindgen(getter)]
    pub fn id(&self) -> Result<String, JsError> {
        match &self.inner.style {
            CoreFillStyle::PatternRef { id } | CoreFillStyle::HatchRef { id } => Ok(id.clone()),
            _ => Err(absent(fill_style_kind(&self.inner.style), "id")),
        }
    }

    /// The `gradient` of a `"gradient"` fill.
    #[wasm_bindgen(getter)]
    pub fn gradient(&self) -> Result<Gradient, JsError> {
        match &self.inner.style {
            CoreFillStyle::Gradient(gradient) => Ok(Gradient::from_core(gradient.clone())),
            _ => Err(absent(fill_style_kind(&self.inner.style), "gradient")),
        }
    }

    /// The fill opacity (`0.0..=1.0`).
    #[wasm_bindgen(getter)]
    pub fn opacity(&self) -> f32 {
        self.inner.opacity
    }

    /// Whether `other` is a `Fill` with equal style and opacity.
    pub fn equals(&self, other: &Fill) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this fill.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Fill {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        if self.inner.opacity == 1.0 {
            format!("Fill(kind={})", quoted(fill_style_kind(&self.inner.style)))
        } else {
            format!(
                "Fill(kind={}, opacity={:?})",
                quoted(fill_style_kind(&self.inner.style)),
                self.inner.opacity
            )
        }
    }
}

fn width_kind(width: &CoreWidth) -> &'static str {
    match width {
        CoreWidth::OnePixel => "one_pixel",
        CoreWidth::OneLegacy => "one_legacy",
        CoreWidth::Scaled(_) => "scaled",
        CoreWidth::Count(_) => "count",
        CoreWidth::Zero => "zero",
    }
}

/// A resolved stroke width.
///
/// `kind` is `"one_pixel"`, `"one_legacy"`, `"scaled"`, `"count"` or
/// `"zero"`; `value` is the width of a `"scaled"` or `"count"` width.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Width {
    pub(crate) inner: CoreWidth,
}

#[wasm_bindgen]
impl Width {
    /// `Width.onePixel()` — the literal one-pixel width.
    #[wasm_bindgen(js_name = "onePixel")]
    pub fn one_pixel() -> Width {
        Self {
            inner: CoreWidth::OnePixel,
        }
    }

    /// `Width.oneLegacy()` — the legacy numeric one form.
    #[wasm_bindgen(js_name = "oneLegacy")]
    pub fn one_legacy() -> Width {
        Self {
            inner: CoreWidth::OneLegacy,
        }
    }

    /// `Width.scaled(value)` — a scaled width in output units.
    pub fn scaled(value: f64) -> Width {
        Self {
            inner: CoreWidth::Scaled(value),
        }
    }

    /// `Width.count(value)` — a raw count width (an unscaled integer).
    pub fn count(value: f64) -> Result<Width, JsError> {
        Ok(Self {
            inner: CoreWidth::Count(to_i64(value, "count")?),
        })
    }

    /// `Width.zero()` — the zero width.
    pub fn zero() -> Width {
        Self {
            inner: CoreWidth::Zero,
        }
    }

    /// The width form.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        width_kind(&self.inner).to_string()
    }

    /// The width value of a `"scaled"` or `"count"` width.
    #[wasm_bindgen(getter)]
    pub fn value(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreWidth::Scaled(value) => Ok(*value),
            CoreWidth::Count(value) => Ok(*value as f64),
            _ => Err(absent(width_kind(&self.inner), "value")),
        }
    }

    /// Whether `other` is a `Width` of the same kind with equal values.
    pub fn equals(&self, other: &Width) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this width.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Width {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("Width(kind={})", quoted(width_kind(&self.inner)))
    }
}

fn line_cap_name(cap: CoreLineCap) -> &'static str {
    match cap {
        CoreLineCap::Round => "round",
        CoreLineCap::Square => "square",
        CoreLineCap::Butt => "butt",
    }
}

fn parse_line_cap(value: &str) -> Result<CoreLineCap, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "round" => Ok(CoreLineCap::Round),
        "square" => Ok(CoreLineCap::Square),
        "butt" => Ok(CoreLineCap::Butt),
        _ => Err(JsError::new(&format!(
            "unknown line cap {value:?} (expected 'round', 'square' or 'butt')"
        ))),
    }
}

fn line_join_name(join: &CoreLineJoin) -> &'static str {
    match join {
        CoreLineJoin::Round => "round",
        CoreLineJoin::Bevel => "bevel",
        CoreLineJoin::Miter { .. } => "miter",
    }
}

fn parse_line_join(
    join: Option<&str>,
    miter_limit: Option<f64>,
) -> Result<Option<CoreLineJoin>, JsError> {
    let parsed = match join {
        None => None,
        Some(value) => Some(match value.to_ascii_lowercase().as_str() {
            "round" => CoreLineJoin::Round,
            "bevel" => CoreLineJoin::Bevel,
            "miter" => {
                let limit = miter_limit
                    .ok_or_else(|| JsError::new("join='miter' requires a miter_limit"))?;
                CoreLineJoin::Miter { limit }
            }
            _ => {
                return Err(JsError::new(&format!(
                    "unknown line join {value:?} (expected 'round', 'bevel' or 'miter')"
                )))
            }
        }),
    };
    let is_miter = matches!(parsed, Some(CoreLineJoin::Miter { .. }));
    if miter_limit.is_some() && !is_miter {
        return Err(JsError::new("miter_limit only applies to join='miter'"));
    }
    Ok(parsed)
}

fn stroke_kind(stroke: &CoreStroke) -> &'static str {
    match stroke {
        CoreStroke::Solid { .. } => "solid",
        CoreStroke::NoneWithZeroWidth => "none_with_zero_width",
        CoreStroke::FromFill { .. } => "from_fill",
    }
}

/// A stroke, resolved by the producing transformer.
///
/// `kind` is `"solid"`, `"none_with_zero_width"` or `"from_fill"`. The
/// `solid` variant carries `color`, `width`, `dash`, `cap`, `join`,
/// `miterLimit` and `opacity`; `from_fill` carries `color`. Other kinds
/// throw an error for a field they do not carry.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Stroke {
    pub(crate) inner: CoreStroke,
}

impl Stroke {
    pub(crate) fn from_core(inner: CoreStroke) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Stroke {
    /// `Stroke.solid(color, width, dash, cap, join, miterLimit, opacity)` —
    /// a painted stroke.
    pub fn solid(
        color: &Color,
        width: &Width,
        dash: Option<Vec<f64>>,
        cap: Option<String>,
        join: Option<String>,
        miter_limit: Option<f64>,
        opacity: f32,
    ) -> Result<Stroke, JsError> {
        Ok(Self {
            inner: CoreStroke::Solid {
                color: color.inner,
                width: width.inner,
                dash: dash.map(CoreDash),
                cap: cap.as_deref().map(parse_line_cap).transpose()?,
                join: parse_line_join(join.as_deref(), miter_limit)?,
                opacity,
            },
        })
    }

    /// `Stroke.noneWithZeroWidth()` — stroke suppressed with a zero width
    /// (the doubly-unpainted quirk).
    #[wasm_bindgen(js_name = "noneWithZeroWidth")]
    pub fn none_with_zero_width() -> Stroke {
        Self {
            inner: CoreStroke::NoneWithZeroWidth,
        }
    }

    /// `Stroke.fromFill(color)` — the unpainted-pen quirk: the stroke falls
    /// back to the fill colour at the one-pixel form.
    #[wasm_bindgen(js_name = "fromFill")]
    pub fn from_fill(color: &Color) -> Stroke {
        Self {
            inner: CoreStroke::FromFill { color: color.inner },
        }
    }

    /// The stroke kind: `"solid"`, `"none_with_zero_width"` or `"from_fill"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        stroke_kind(&self.inner).to_string()
    }

    /// The stroke `color`.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Result<Color, JsError> {
        match &self.inner {
            CoreStroke::Solid { color, .. } | CoreStroke::FromFill { color } => {
                Ok(Color::from_core(*color))
            }
            _ => Err(absent(stroke_kind(&self.inner), "color")),
        }
    }

    /// The resolved `width` of a `solid` stroke.
    #[wasm_bindgen(getter)]
    pub fn width(&self) -> Result<Width, JsError> {
        match &self.inner {
            CoreStroke::Solid { width, .. } => Ok(Width { inner: *width }),
            _ => Err(absent(stroke_kind(&self.inner), "width")),
        }
    }

    /// The dash pattern (in output units) of a `solid` stroke, or
    /// `undefined`.
    #[wasm_bindgen(getter)]
    pub fn dash(&self) -> Result<Option<Vec<f64>>, JsError> {
        match &self.inner {
            CoreStroke::Solid { dash, .. } => Ok(dash.as_ref().map(|dash| dash.0.clone())),
            _ => Err(absent(stroke_kind(&self.inner), "dash")),
        }
    }

    /// The line cap of a `solid` stroke (`"round"`, `"square"` or `"butt"`),
    /// or `undefined`.
    #[wasm_bindgen(getter)]
    pub fn cap(&self) -> Result<Option<String>, JsError> {
        match &self.inner {
            CoreStroke::Solid { cap, .. } => Ok(cap.map(|cap| line_cap_name(cap).to_string())),
            _ => Err(absent(stroke_kind(&self.inner), "cap")),
        }
    }

    /// The line join of a `solid` stroke (`"round"`, `"bevel"` or
    /// `"miter"`), or `undefined`.
    #[wasm_bindgen(getter)]
    pub fn join(&self) -> Result<Option<String>, JsError> {
        match &self.inner {
            CoreStroke::Solid { join, .. } => {
                Ok(join.as_ref().map(|join| line_join_name(join).to_string()))
            }
            _ => Err(absent(stroke_kind(&self.inner), "join")),
        }
    }

    /// The miter limit of a `solid` stroke whose join is `"miter"`, or
    /// `undefined`.
    #[wasm_bindgen(getter, js_name = "miterLimit")]
    pub fn miter_limit(&self) -> Result<Option<f64>, JsError> {
        match &self.inner {
            CoreStroke::Solid { join, .. } => Ok(match join {
                Some(CoreLineJoin::Miter { limit }) => Some(*limit),
                _ => None,
            }),
            _ => Err(absent(stroke_kind(&self.inner), "miter_limit")),
        }
    }

    /// The stroke opacity (`0.0..=1.0`) of a `solid` stroke.
    #[wasm_bindgen(getter)]
    pub fn opacity(&self) -> Result<f32, JsError> {
        match &self.inner {
            CoreStroke::Solid { opacity, .. } => Ok(*opacity),
            _ => Err(absent(stroke_kind(&self.inner), "opacity")),
        }
    }

    /// Whether `other` is a `Stroke` with equal values.
    pub fn equals(&self, other: &Stroke) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this stroke.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Stroke {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("Stroke(kind={})", quoted(stroke_kind(&self.inner)))
    }
}

/// The paint attached to a drawn shape: fill, stroke, and an optional clip
/// reference (a `DefineClip` id), plus the stroke-from-fill quirk flag and
/// the run's overall opacity.
#[wasm_bindgen]
#[derive(Clone)]
pub struct PathPaint {
    pub(crate) inner: CorePathPaint,
}

#[wasm_bindgen]
impl PathPaint {
    /// Paint from its parts: fill, stroke, clip definition id, the
    /// stroke-from-fill flag, and the overall opacity.
    #[wasm_bindgen(constructor)]
    pub fn new(
        fill: Option<Fill>,
        stroke: Option<Stroke>,
        clip: Option<u32>,
        stroke_from_fill: bool,
        opacity: f32,
    ) -> PathPaint {
        Self {
            inner: CorePathPaint {
                fill: fill.map(|fill| fill.inner),
                stroke: stroke.map(|stroke| stroke.inner),
                clip,
                stroke_from_fill,
                opacity,
            },
        }
    }

    /// The fill, if any.
    #[wasm_bindgen(getter)]
    pub fn fill(&self) -> Option<Fill> {
        self.inner.fill.clone().map(Fill::from_core)
    }

    /// The stroke, if any.
    #[wasm_bindgen(getter)]
    pub fn stroke(&self) -> Option<Stroke> {
        self.inner.stroke.clone().map(Stroke::from_core)
    }

    /// The clip definition id the paint references, if any.
    #[wasm_bindgen(getter)]
    pub fn clip(&self) -> Option<u32> {
        self.inner.clip
    }

    /// Whether the stroke fell back to the fill colour at the one-pixel
    /// width.
    #[wasm_bindgen(getter, js_name = "strokeFromFill")]
    pub fn stroke_from_fill(&self) -> bool {
        self.inner.stroke_from_fill
    }

    /// The run's overall opacity (`0.0..=1.0`, `1.0` fully opaque).
    #[wasm_bindgen(getter)]
    pub fn opacity(&self) -> f32 {
        self.inner.opacity
    }

    /// Whether `other` is a `PathPaint` with equal values.
    pub fn equals(&self, other: &PathPaint) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this paint.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> PathPaint {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        let clip = match self.inner.clip {
            Some(id) => id.to_string(),
            None => "undefined".to_string(),
        };
        format!(
            "PathPaint(fill={}, stroke={}, clip={})",
            js_bool(self.inner.fill.is_some()),
            js_bool(self.inner.stroke.is_some()),
            clip
        )
    }
}

fn arrangement_kind(arrangement: &CoreArrangement) -> &'static str {
    match arrangement {
        CoreArrangement::RegionStrokeFirst => "region_stroke_first",
        CoreArrangement::RegionFillFirst => "region_fill_first",
        CoreArrangement::ContourOpen { .. } => "contour_open",
        CoreArrangement::DeferredPath => "deferred_path",
        CoreArrangement::FormClosed => "form_closed",
        CoreArrangement::AttrMap => "attr_map",
        CoreArrangement::SolidRectFill => "solid_rect_fill",
        CoreArrangement::BareShape => "bare_shape",
    }
}

/// How a drawn shape's paint attaches to its geometry: one value per
/// authoring family.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Arrangement {
    pub(crate) inner: CoreArrangement,
}

impl Arrangement {
    pub(crate) fn from_core(inner: CoreArrangement) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Arrangement {
    /// `Arrangement.regionStrokeFirst()` — a closed region painted
    /// stroke-first.
    #[wasm_bindgen(js_name = "regionStrokeFirst")]
    pub fn region_stroke_first() -> Arrangement {
        Self::from_core(CoreArrangement::RegionStrokeFirst)
    }

    /// `Arrangement.regionFillFirst()` — a closed region painted fill-first.
    #[wasm_bindgen(js_name = "regionFillFirst")]
    pub fn region_fill_first() -> Arrangement {
        Self::from_core(CoreArrangement::RegionFillFirst)
    }

    /// `Arrangement.contourOpen(leadingFillSpace)` — an open contour painted
    /// stroke-only, with an explicit unfilled fallback.
    #[wasm_bindgen(js_name = "contourOpen")]
    pub fn contour_open(leading_fill_space: bool) -> Arrangement {
        Self::from_core(CoreArrangement::ContourOpen { leading_fill_space })
    }

    /// `Arrangement.deferredPath()` — a deferred path painted at its closing
    /// action.
    #[wasm_bindgen(js_name = "deferredPath")]
    pub fn deferred_path() -> Arrangement {
        Self::from_core(CoreArrangement::DeferredPath)
    }

    /// `Arrangement.formClosed()` — a closed form painted stroke-then-fill
    /// with the wide tag close.
    #[wasm_bindgen(js_name = "formClosed")]
    pub fn form_closed() -> Arrangement {
        Self::from_core(CoreArrangement::FormClosed)
    }

    /// `Arrangement.attrMap()` — the attribute-map family.
    #[wasm_bindgen(js_name = "attrMap")]
    pub fn attr_map() -> Arrangement {
        Self::from_core(CoreArrangement::AttrMap)
    }

    /// `Arrangement.solidRectFill()` — a solid-filled rectangle expressed as
    /// a path.
    #[wasm_bindgen(js_name = "solidRectFill")]
    pub fn solid_rect_fill() -> Arrangement {
        Self::from_core(CoreArrangement::SolidRectFill)
    }

    /// `Arrangement.bareShape()` — the bare shape emission.
    #[wasm_bindgen(js_name = "bareShape")]
    pub fn bare_shape() -> Arrangement {
        Self::from_core(CoreArrangement::BareShape)
    }

    /// The authoring family kind.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        arrangement_kind(&self.inner).to_string()
    }

    /// The `leadingFillSpace` flag of a `contour_open` arrangement.
    #[wasm_bindgen(getter, js_name = "leadingFillSpace")]
    pub fn leading_fill_space(&self) -> Result<bool, JsError> {
        match &self.inner {
            CoreArrangement::ContourOpen { leading_fill_space } => Ok(*leading_fill_space),
            _ => Err(absent(arrangement_kind(&self.inner), "leading_fill_space")),
        }
    }

    /// Whether `other` is an `Arrangement` of the same family (and flags).
    pub fn equals(&self, other: &Arrangement) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this arrangement.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Arrangement {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "Arrangement(kind={})",
            quoted(arrangement_kind(&self.inner))
        )
    }
}

/// The resolved device pen: style bits, width and colour.
#[wasm_bindgen]
#[derive(Clone)]
pub struct DevicePen {
    pub(crate) inner: CoreDevicePen,
}

impl DevicePen {
    pub(crate) fn from_core(inner: CoreDevicePen) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl DevicePen {
    /// A device pen from its style bits, width and colour.
    #[wasm_bindgen(constructor)]
    pub fn new(style: f64, width: &DevicePoint, color: &Color) -> Result<DevicePen, JsError> {
        Ok(Self {
            inner: CoreDevicePen {
                style: to_u32(style, "style")?,
                width: width.inner,
                color: color.inner,
            },
        })
    }

    /// The pen style bits.
    #[wasm_bindgen(getter)]
    pub fn style(&self) -> u32 {
        self.inner.style
    }

    /// The pen width in device units.
    #[wasm_bindgen(getter)]
    pub fn width(&self) -> DevicePoint {
        DevicePoint::from_core(self.inner.width)
    }

    /// The pen colour.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Color {
        Color::from_core(self.inner.color)
    }

    /// Whether `other` is a `DevicePen` with equal values.
    pub fn equals(&self, other: &DevicePen) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this pen.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> DevicePen {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "DevicePen(style={}, width=DevicePoint(x={}, y={}), color=Color(red={}, green={}, blue={}))",
            self.inner.style,
            self.inner.width.x,
            self.inner.width.y,
            self.inner.color.red,
            self.inner.color.green,
            self.inner.color.blue
        )
    }
}

fn device_brush_kind(brush: &CoreDeviceBrush) -> &'static str {
    match brush {
        CoreDeviceBrush::Solid { .. } => "solid",
        CoreDeviceBrush::Pattern { .. } => "pattern",
    }
}

/// The resolved device brush: a solid colour or a raster pattern reference.
#[wasm_bindgen]
#[derive(Clone)]
pub struct DeviceBrush {
    pub(crate) inner: CoreDeviceBrush,
}

impl DeviceBrush {
    pub(crate) fn from_core(inner: CoreDeviceBrush) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl DeviceBrush {
    /// `DeviceBrush.solid(style, color)` — a solid (or null) colour brush.
    pub fn solid(style: f64, color: &Color) -> Result<DeviceBrush, JsError> {
        Ok(Self {
            inner: CoreDeviceBrush::Solid {
                style: to_u32(style, "style")?,
                color: color.inner,
            },
        })
    }

    /// `DeviceBrush.pattern(id)` — a reference to the raster pattern
    /// definition `id`.
    pub fn pattern(id: String) -> DeviceBrush {
        Self {
            inner: CoreDeviceBrush::Pattern { id },
        }
    }

    /// `"solid"` or `"pattern"`.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        device_brush_kind(&self.inner).to_string()
    }

    /// The style bits of a `solid` brush.
    #[wasm_bindgen(getter)]
    pub fn style(&self) -> Result<u32, JsError> {
        match &self.inner {
            CoreDeviceBrush::Solid { style, .. } => Ok(*style),
            _ => Err(absent(device_brush_kind(&self.inner), "style")),
        }
    }

    /// The colour of a `solid` brush.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Result<Color, JsError> {
        match &self.inner {
            CoreDeviceBrush::Solid { color, .. } => Ok(Color::from_core(*color)),
            _ => Err(absent(device_brush_kind(&self.inner), "color")),
        }
    }

    /// The pattern definition `id` of a `pattern` brush.
    #[wasm_bindgen(getter)]
    pub fn id(&self) -> Result<String, JsError> {
        match &self.inner {
            CoreDeviceBrush::Pattern { id } => Ok(id.clone()),
            _ => Err(absent(device_brush_kind(&self.inner), "id")),
        }
    }

    /// Whether `other` is a `DeviceBrush` with equal values.
    pub fn equals(&self, other: &DeviceBrush) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this brush.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> DeviceBrush {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "DeviceBrush(kind={})",
            quoted(device_brush_kind(&self.inner))
        )
    }
}

/// The resolved device paint a drawn run selects.
#[wasm_bindgen]
#[derive(Clone)]
pub struct DevicePaint {
    pub(crate) inner: CoreDevicePaint,
}

impl DevicePaint {
    pub(crate) fn from_core(inner: CoreDevicePaint) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl DevicePaint {
    /// Device paint from its pen, brush and miter limit (all optional).
    #[wasm_bindgen(constructor)]
    pub fn new(
        pen: Option<DevicePen>,
        brush: Option<DeviceBrush>,
        miter_limit: Option<f32>,
    ) -> DevicePaint {
        Self {
            inner: CoreDevicePaint {
                pen: pen.map(|pen| pen.inner),
                brush: brush.map(|brush| brush.inner),
                miter_limit,
            },
        }
    }

    /// The resolved pen, if any.
    #[wasm_bindgen(getter)]
    pub fn pen(&self) -> Option<DevicePen> {
        self.inner.pen.map(DevicePen::from_core)
    }

    /// The resolved brush, if any.
    #[wasm_bindgen(getter)]
    pub fn brush(&self) -> Option<DeviceBrush> {
        self.inner.brush.clone().map(DeviceBrush::from_core)
    }

    /// The miter limit the run sets, if any.
    #[wasm_bindgen(getter, js_name = "miterLimit")]
    pub fn miter_limit(&self) -> Option<f32> {
        self.inner.miter_limit
    }

    /// Whether `other` is a `DevicePaint` with equal values.
    pub fn equals(&self, other: &DevicePaint) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this paint.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> DevicePaint {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "DevicePaint(pen={}, brush={}, miter_limit={})",
            js_bool(self.inner.pen.is_some()),
            js_bool(self.inner.brush.is_some()),
            opt_float(self.inner.miter_limit.map(f64::from))
        )
    }
}
