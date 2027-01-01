//! wasm-bindgen wrappers for the Drawing Model text vocabulary: text runs,
//! resolved device facts, and recovered native font facts.

use eikogram::{
    BaselineMode as CoreBaselineMode, Color as CoreColor, TextAnchor as CoreTextAnchor,
    TextDraw as CoreTextDraw, TextNative as CoreTextNative, TextRun as CoreTextRun,
};
use wasm_bindgen::prelude::*;

use crate::drawing::{DevicePoint, DeviceRect};
use crate::paint::Color;
use crate::{opt_float, quoted, to_i32, to_i64, to_u32};

fn text_anchor_name(anchor: CoreTextAnchor) -> &'static str {
    match anchor {
        CoreTextAnchor::Start => "start",
        CoreTextAnchor::Middle => "middle",
        CoreTextAnchor::End => "end",
    }
}

fn parse_text_anchor(value: &str) -> Result<CoreTextAnchor, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "start" => Ok(CoreTextAnchor::Start),
        "middle" => Ok(CoreTextAnchor::Middle),
        "end" => Ok(CoreTextAnchor::End),
        _ => Err(JsError::new(&format!(
            "unknown text anchor {value:?} (expected 'start', 'middle' or 'end')"
        ))),
    }
}

fn baseline_mode_name(mode: CoreBaselineMode) -> &'static str {
    match mode {
        CoreBaselineMode::AtY => "at_y",
        CoreBaselineMode::Raised => "raised",
    }
}

fn parse_baseline_mode(value: &str) -> Result<CoreBaselineMode, JsError> {
    match value.to_ascii_lowercase().as_str() {
        "at_y" => Ok(CoreBaselineMode::AtY),
        "raised" => Ok(CoreBaselineMode::Raised),
        _ => Err(JsError::new(&format!(
            "unknown baseline mode {value:?} (expected 'at_y' or 'raised')"
        ))),
    }
}

/// The recovered native font facts of a canonical rotated text run.
#[wasm_bindgen]
#[derive(Clone)]
pub struct TextNative {
    pub(crate) inner: CoreTextNative,
}

#[wasm_bindgen]
impl TextNative {
    /// Recovered native font facts: the escapement (tenths of a degree) and
    /// the optional native height and baseline.
    #[wasm_bindgen(constructor)]
    pub fn new(
        escapement: f64,
        height: Option<f64>,
        y: Option<f64>,
    ) -> Result<TextNative, JsError> {
        Ok(Self {
            inner: CoreTextNative {
                escapement: to_i32(escapement, "escapement")?,
                height,
                y,
            },
        })
    }

    /// The escapement in tenths of a degree.
    #[wasm_bindgen(getter)]
    pub fn escapement(&self) -> i32 {
        self.inner.escapement
    }

    /// The recovered native height, if any.
    #[wasm_bindgen(getter)]
    pub fn height(&self) -> Option<f64> {
        self.inner.height
    }

    /// The recovered native baseline, if any.
    #[wasm_bindgen(getter)]
    pub fn y(&self) -> Option<f64> {
        self.inner.y
    }

    /// Whether `other` is a `TextNative` with equal values.
    pub fn equals(&self, other: &TextNative) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of these facts.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> TextNative {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "TextNative(escapement={}, height={}, y={})",
            self.inner.escapement,
            opt_float(self.inner.height),
            opt_float(self.inner.y)
        )
    }
}

/// A text run's resolved device facts: the declared bounds, the reference
/// point, the selected font identity bytes, and the alignment mode.
#[wasm_bindgen]
#[derive(Clone)]
pub struct TextRun {
    pub(crate) inner: CoreTextRun,
}

impl TextRun {
    pub(crate) fn from_core(inner: CoreTextRun) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl TextRun {
    /// Resolved device facts from its bounds, reference point, font identity
    /// bytes, and alignment mode.
    #[wasm_bindgen(constructor)]
    pub fn new(
        bounds: &DeviceRect,
        reference: &DevicePoint,
        font: Vec<u8>,
        align: f64,
    ) -> Result<TextRun, JsError> {
        Ok(Self::from_core(CoreTextRun {
            bounds: bounds.inner,
            reference: reference.inner,
            font,
            align: to_u32(align, "align")?,
        }))
    }

    /// The declared run bounds (device units).
    #[wasm_bindgen(getter)]
    pub fn bounds(&self) -> DeviceRect {
        DeviceRect::from_core(self.inner.bounds)
    }

    /// The reference point (device units).
    #[wasm_bindgen(getter)]
    pub fn reference(&self) -> DevicePoint {
        DevicePoint::from_core(self.inner.reference)
    }

    /// The selected font identity bytes.
    #[wasm_bindgen(getter)]
    pub fn font(&self) -> Vec<u8> {
        self.inner.font.clone()
    }

    /// The alignment mode.
    #[wasm_bindgen(getter)]
    pub fn align(&self) -> u32 {
        self.inner.align
    }

    /// Whether `other` is a `TextRun` with equal values.
    pub fn equals(&self, other: &TextRun) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of these device facts.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> TextRun {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "TextRun(align={}, font_bytes={})",
            self.inner.align,
            self.inner.font.len()
        )
    }
}

/// A text run in output space: resolved placement, font identity, anchors,
/// and content.
///
/// `anchor` is `"start"`, `"middle"` or `"end"`; `baseline` is `"at_y"` or
/// `"raised"`. `color` defaults to black (`Color(0, 0, 0)`) in the
/// TypeScript wrapper.
#[wasm_bindgen]
#[derive(Clone)]
pub struct TextDraw {
    pub(crate) inner: CoreTextDraw,
}

#[wasm_bindgen]
impl TextDraw {
    /// A text run: placement (`x`, `y`, `font_height`), `content`, and the
    /// optional font facts.
    #[wasm_bindgen(constructor)]
    pub fn new(
        x: f64,
        y: f64,
        font_height: f64,
        content: String,
        face: Option<String>,
        color: Option<Color>,
        rotation: Option<f64>,
        italic: bool,
        underline: bool,
        strikeout: bool,
        weight: f64,
        anchor: String,
        baseline: String,
        native: Option<TextNative>,
        font_continuation: bool,
        device_run: Option<TextRun>,
    ) -> Result<TextDraw, JsError> {
        let rotation = match rotation {
            Some(value) => Some(to_i32(value, "rotation")?),
            None => None,
        };
        Ok(Self {
            inner: CoreTextDraw {
                x,
                y,
                font_height,
                face,
                color: color
                    .map(|color| color.inner)
                    .unwrap_or_else(CoreColor::black),
                rotation,
                italic,
                underline,
                strikeout,
                weight: to_i64(weight, "weight")?,
                anchor: parse_text_anchor(&anchor)?,
                baseline: parse_baseline_mode(&baseline)?,
                content,
                native: native.map(|native| native.inner),
                font_continuation,
                device_run: device_run.map(|run| run.inner),
            },
        })
    }

    /// The run's x coordinate in output space.
    #[wasm_bindgen(getter)]
    pub fn x(&self) -> f64 {
        self.inner.x
    }

    /// The run's y coordinate in output space.
    #[wasm_bindgen(getter)]
    pub fn y(&self) -> f64 {
        self.inner.y
    }

    /// The resolved font height in output units.
    #[wasm_bindgen(getter, js_name = "fontHeight")]
    pub fn font_height(&self) -> f64 {
        self.inner.font_height
    }

    /// The font family identity, or `undefined` when the run carries none.
    #[wasm_bindgen(getter)]
    pub fn face(&self) -> Option<String> {
        self.inner.face.clone()
    }

    /// The run colour.
    #[wasm_bindgen(getter)]
    pub fn color(&self) -> Color {
        Color::from_core(self.inner.color)
    }

    /// The whole-degree rotation, when the font carries an escapement.
    #[wasm_bindgen(getter)]
    pub fn rotation(&self) -> Option<i32> {
        self.inner.rotation
    }

    /// Whether the run is italic.
    #[wasm_bindgen(getter)]
    pub fn italic(&self) -> bool {
        self.inner.italic
    }

    /// Whether the run is underlined.
    #[wasm_bindgen(getter)]
    pub fn underline(&self) -> bool {
        self.inner.underline
    }

    /// Whether the run is struck out.
    #[wasm_bindgen(getter)]
    pub fn strikeout(&self) -> bool {
        self.inner.strikeout
    }

    /// The font weight (zero weights are omitted at emission).
    #[wasm_bindgen(getter)]
    pub fn weight(&self) -> f64 {
        self.inner.weight as f64
    }

    /// The horizontal anchor: `"start"`, `"middle"` or `"end"`.
    #[wasm_bindgen(getter)]
    pub fn anchor(&self) -> String {
        text_anchor_name(self.inner.anchor).to_string()
    }

    /// The vertical placement: `"at_y"` or `"raised"`.
    #[wasm_bindgen(getter)]
    pub fn baseline(&self) -> String {
        baseline_mode_name(self.inner.baseline).to_string()
    }

    /// The text content.
    #[wasm_bindgen(getter)]
    pub fn content(&self) -> String {
        self.inner.content.clone()
    }

    /// The recovered native font facts, if any.
    #[wasm_bindgen(getter)]
    pub fn native(&self) -> Option<TextNative> {
        self.inner.native.map(|native| TextNative { inner: native })
    }

    /// Whether the run continues the previous run's font state.
    #[wasm_bindgen(getter, js_name = "fontContinuation")]
    pub fn font_continuation(&self) -> bool {
        self.inner.font_continuation
    }

    /// The run's resolved device facts, if any.
    #[wasm_bindgen(getter, js_name = "deviceRun")]
    pub fn device_run(&self) -> Option<TextRun> {
        self.inner.device_run.clone().map(TextRun::from_core)
    }

    /// Whether `other` is a `TextDraw` with equal values.
    pub fn equals(&self, other: &TextDraw) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this text run.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> TextDraw {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "TextDraw(x={:?}, y={:?}, content={})",
            self.inner.x,
            self.inner.y,
            quoted(&self.inner.content)
        )
    }
}
