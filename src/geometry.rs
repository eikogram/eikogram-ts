//! wasm-bindgen wrappers for the Drawing Model geometry vocabulary: affine
//! matrices, path segments, and authored path geometry.

use eikogram::{
    CoordJoin as CoreCoordJoin, Matrix as CoreMatrix, PathGeometry as CorePathGeometry,
    Segment as CoreSegment,
};
use wasm_bindgen::prelude::*;

use crate::{absent, js_bool, quoted};

pub(crate) fn coord_join_name(join: CoreCoordJoin) -> &'static str {
    match join {
        CoreCoordJoin::Tuple => "tuple",
        CoreCoordJoin::Sequence => "sequence",
    }
}

fn parse_coord_join(value: &str) -> Result<CoreCoordJoin, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "tuple" => Ok(CoreCoordJoin::Tuple),
        "sequence" => Ok(CoreCoordJoin::Sequence),
        _ => Err(JsError::new(&format!(
            "unknown coordinate join {value:?} (expected 'tuple' or 'sequence')"
        ))),
    }
}

/// A 2D affine matrix in output space: `[m11 m12; m21 m22]` plus the
/// translation `(dx, dy)`.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Matrix {
    pub(crate) inner: CoreMatrix,
}

impl Matrix {
    pub(crate) fn from_core(inner: CoreMatrix) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Matrix {
    /// Build a matrix from its six components.
    #[wasm_bindgen(constructor)]
    pub fn new(m11: f64, m12: f64, m21: f64, m22: f64, dx: f64, dy: f64) -> Matrix {
        Self {
            inner: CoreMatrix {
                m11,
                m12,
                m21,
                m22,
                dx,
                dy,
            },
        }
    }

    /// The identity matrix.
    pub fn identity() -> Matrix {
        Self::from_core(CoreMatrix::identity())
    }

    /// The `m11` scale component.
    #[wasm_bindgen(getter)]
    pub fn m11(&self) -> f64 {
        self.inner.m11
    }

    /// The `m12` shear component.
    #[wasm_bindgen(getter)]
    pub fn m12(&self) -> f64 {
        self.inner.m12
    }

    /// The `m21` shear component.
    #[wasm_bindgen(getter)]
    pub fn m21(&self) -> f64 {
        self.inner.m21
    }

    /// The `m22` scale component.
    #[wasm_bindgen(getter)]
    pub fn m22(&self) -> f64 {
        self.inner.m22
    }

    /// The `dx` translation component.
    #[wasm_bindgen(getter)]
    pub fn dx(&self) -> f64 {
        self.inner.dx
    }

    /// The `dy` translation component.
    #[wasm_bindgen(getter)]
    pub fn dy(&self) -> f64 {
        self.inner.dy
    }

    /// Whether `other` is a `Matrix` with equal components.
    pub fn equals(&self, other: &Matrix) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this matrix.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Matrix {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "Matrix(m11={:?}, m12={:?}, m21={:?}, m22={:?}, dx={:?}, dy={:?})",
            self.inner.m11,
            self.inner.m12,
            self.inner.m21,
            self.inner.m22,
            self.inner.dx,
            self.inner.dy
        )
    }
}

fn segment_kind(segment: &CoreSegment) -> &'static str {
    match segment {
        CoreSegment::MoveTo { .. } => "move_to",
        CoreSegment::LineTo { .. } => "line_to",
        CoreSegment::CubicTo { .. } => "cubic_to",
        CoreSegment::ArcTo { .. } => "arc_to",
        CoreSegment::Close => "close",
    }
}

/// One path segment in output space.
///
/// `kind` is `"move_to"`, `"line_to"`, `"cubic_to"`, `"arc_to"` or
/// `"close"`. The coordinate fields are attributes of the matching kind;
/// reading a field the kind does not carry throws an error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Segment {
    pub(crate) inner: CoreSegment,
}

impl Segment {
    pub(crate) fn from_core(inner: CoreSegment) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Segment {
    /// `Segment.moveTo(x, y)` — start a new subpath at `(x, y)`.
    #[wasm_bindgen(js_name = "moveTo")]
    pub fn move_to(x: f64, y: f64) -> Segment {
        Self::from_core(CoreSegment::MoveTo { x, y })
    }

    /// `Segment.lineTo(x, y)` — append a straight line to `(x, y)`.
    #[wasm_bindgen(js_name = "lineTo")]
    pub fn line_to(x: f64, y: f64) -> Segment {
        Self::from_core(CoreSegment::LineTo { x, y })
    }

    /// `Segment.cubicTo(x1, y1, x2, y2, x, y)` — append a cubic Bézier curve.
    #[wasm_bindgen(js_name = "cubicTo")]
    pub fn cubic_to(x1: f64, y1: f64, x2: f64, y2: f64, x: f64, y: f64) -> Segment {
        Self::from_core(CoreSegment::CubicTo {
            x1,
            y1,
            x2,
            y2,
            x,
            y,
        })
    }

    /// `Segment.arcTo(rx, ry, rotation, large, sweep, x, y)` — append an
    /// elliptical arc to `(x, y)`.
    #[wasm_bindgen(js_name = "arcTo")]
    pub fn arc_to(
        rx: f64,
        ry: f64,
        rotation: f64,
        large: bool,
        sweep: bool,
        x: f64,
        y: f64,
    ) -> Segment {
        Self::from_core(CoreSegment::ArcTo {
            rx,
            ry,
            rotation,
            large,
            sweep,
            x,
            y,
        })
    }

    /// `Segment.close()` — close the current subpath.
    pub fn close() -> Segment {
        Self::from_core(CoreSegment::Close)
    }

    /// The segment kind.
    #[wasm_bindgen(getter)]
    pub fn kind(&self) -> String {
        segment_kind(&self.inner).to_string()
    }

    /// The end-point `x` of `move_to`, `line_to`, `cubic_to` and `arc_to`.
    #[wasm_bindgen(getter)]
    pub fn x(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::MoveTo { x, .. }
            | CoreSegment::LineTo { x, .. }
            | CoreSegment::CubicTo { x, .. }
            | CoreSegment::ArcTo { x, .. } => Ok(*x),
            _ => Err(absent(segment_kind(&self.inner), "x")),
        }
    }

    /// The end-point `y` of `move_to`, `line_to`, `cubic_to` and `arc_to`.
    #[wasm_bindgen(getter)]
    pub fn y(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::MoveTo { y, .. }
            | CoreSegment::LineTo { y, .. }
            | CoreSegment::CubicTo { y, .. }
            | CoreSegment::ArcTo { y, .. } => Ok(*y),
            _ => Err(absent(segment_kind(&self.inner), "y")),
        }
    }

    /// First control point `x1` of `cubic_to`.
    #[wasm_bindgen(getter)]
    pub fn x1(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::CubicTo { x1, .. } => Ok(*x1),
            _ => Err(absent(segment_kind(&self.inner), "x1")),
        }
    }

    /// First control point `y1` of `cubic_to`.
    #[wasm_bindgen(getter)]
    pub fn y1(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::CubicTo { y1, .. } => Ok(*y1),
            _ => Err(absent(segment_kind(&self.inner), "y1")),
        }
    }

    /// Second control point `x2` of `cubic_to`.
    #[wasm_bindgen(getter)]
    pub fn x2(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::CubicTo { x2, .. } => Ok(*x2),
            _ => Err(absent(segment_kind(&self.inner), "x2")),
        }
    }

    /// Second control point `y2` of `cubic_to`.
    #[wasm_bindgen(getter)]
    pub fn y2(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::CubicTo { y2, .. } => Ok(*y2),
            _ => Err(absent(segment_kind(&self.inner), "y2")),
        }
    }

    /// The `rx` extent of `arc_to`.
    #[wasm_bindgen(getter)]
    pub fn rx(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::ArcTo { rx, .. } => Ok(*rx),
            _ => Err(absent(segment_kind(&self.inner), "rx")),
        }
    }

    /// The `ry` extent of `arc_to`.
    #[wasm_bindgen(getter)]
    pub fn ry(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::ArcTo { ry, .. } => Ok(*ry),
            _ => Err(absent(segment_kind(&self.inner), "ry")),
        }
    }

    /// The axis `rotation` of `arc_to`.
    #[wasm_bindgen(getter)]
    pub fn rotation(&self) -> Result<f64, JsError> {
        match &self.inner {
            CoreSegment::ArcTo { rotation, .. } => Ok(*rotation),
            _ => Err(absent(segment_kind(&self.inner), "rotation")),
        }
    }

    /// The `large` extent-choice flag of `arc_to`.
    #[wasm_bindgen(getter)]
    pub fn large(&self) -> Result<bool, JsError> {
        match &self.inner {
            CoreSegment::ArcTo { large, .. } => Ok(*large),
            _ => Err(absent(segment_kind(&self.inner), "large")),
        }
    }

    /// The `sweep` extent-choice flag of `arc_to`.
    #[wasm_bindgen(getter)]
    pub fn sweep(&self) -> Result<bool, JsError> {
        match &self.inner {
            CoreSegment::ArcTo { sweep, .. } => Ok(*sweep),
            _ => Err(absent(segment_kind(&self.inner), "sweep")),
        }
    }

    /// Whether `other` is a `Segment` of the same kind with equal values.
    pub fn equals(&self, other: &Segment) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this segment.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Segment {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        match &self.inner {
            CoreSegment::MoveTo { x, y } => {
                format!("Segment(kind='move_to', x={x:?}, y={y:?})")
            }
            CoreSegment::LineTo { x, y } => {
                format!("Segment(kind='line_to', x={x:?}, y={y:?})")
            }
            CoreSegment::CubicTo {
                x1,
                y1,
                x2,
                y2,
                x,
                y,
            } => format!(
                "Segment(kind='cubic_to', x1={x1:?}, y1={y1:?}, x2={x2:?}, y2={y2:?}, x={x:?}, y={y:?})"
            ),
            CoreSegment::ArcTo {
                rx,
                ry,
                rotation,
                large,
                sweep,
                x,
                y,
            } => format!(
                "Segment(kind='arc_to', rx={rx:?}, ry={ry:?}, rotation={rotation:?}, large={}, sweep={}, x={x:?}, y={y:?})",
                js_bool(*large),
                js_bool(*sweep)
            ),
            CoreSegment::Close => "Segment(kind='close')".to_string(),
        }
    }
}

/// Authored path geometry: an ordered segment list plus the pair-join style
/// of its authoring family.
///
/// Mutable: `push(segment)` appends one segment (the Rust
/// `PathGeometry::push`).
#[wasm_bindgen]
#[derive(Clone)]
pub struct PathGeometry {
    pub(crate) inner: CorePathGeometry,
}

impl PathGeometry {
    pub(crate) fn from_core(inner: CorePathGeometry) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl PathGeometry {
    /// Authored path geometry from its pair-join style (`"tuple"` or
    /// `"sequence"`) and the ordered segments.
    #[wasm_bindgen(constructor)]
    pub fn new(join: String, segments: Vec<Segment>) -> Result<PathGeometry, JsError> {
        let mut inner = CorePathGeometry::new(parse_coord_join(&join)?);
        inner.segments = segments.into_iter().map(|segment| segment.inner).collect();
        Ok(Self { inner })
    }

    /// The ordered segments (fresh copies on every access).
    #[wasm_bindgen(getter)]
    pub fn segments(&self) -> Vec<Segment> {
        self.inner
            .segments
            .iter()
            .map(|segment| Segment::from_core(*segment))
            .collect()
    }

    /// The pair-join style: `"tuple"` (`x,y`) or `"sequence"` (`x y`).
    #[wasm_bindgen(getter)]
    pub fn join(&self) -> String {
        coord_join_name(self.inner.join).to_string()
    }

    /// Append one segment.
    pub fn push(&mut self, segment: &Segment) {
        self.inner.push(segment.inner);
    }

    /// Whether `other` is a `PathGeometry` with equal segments and join.
    pub fn equals(&self, other: &PathGeometry) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this geometry.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> PathGeometry {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "PathGeometry(segments={}, join={})",
            self.inner.segments.len(),
            quoted(coord_join_name(self.inner.join))
        )
    }
}
