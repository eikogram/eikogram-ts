//! wasm-bindgen bindings for `eikogram` — the Eikogram Drawing Model (EKM),
//! the format-neutral vector drawing super-model.
//!
//! The public TypeScript entry point is the wrapper in `src/index.ts`; this
//! crate is the raw wasm surface it loads. Every value type comes from the
//! published `eikogram` crate (version 0.1.7, `gradients` feature): the
//! drawing, its canvas and preamble, the display-list items, shapes, paths,
//! fills, strokes, gradients, text runs, raster references, and the
//! projection `LossReport`.
//!
//! ```js
//! // The public API is the TypeScript wrapper; see README.md.
//! ```

// The model constructors (TextDraw, Draw, Gradient::radial, Stroke::solid)
// mirror the Rust model's field lists one-for-one.
#![allow(clippy::too_many_arguments)]

use wasm_bindgen::prelude::*;

mod drawing;
mod geometry;
mod paint;
mod projection;
mod raster;
mod text;

/// The package version (`"0.1.0"`), from `Cargo.toml`.
#[wasm_bindgen(js_name = "version")]
pub fn version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

/// A boolean spelled the JavaScript way for `toString()` forms.
pub(crate) fn js_bool(value: bool) -> &'static str {
    if value {
        "true"
    } else {
        "false"
    }
}

/// `undefined` or a JavaScript-style number for `toString()` forms.
pub(crate) fn opt_float(value: Option<f64>) -> String {
    match value {
        Some(value) => format!("{value:?}"),
        None => "undefined".to_string(),
    }
}

/// Quote a string for `toString()` forms: single-quoted with escapes.
pub(crate) fn quoted(value: &str) -> String {
    let mut out = String::from("'");
    for c in value.chars() {
        match c {
            '\\' => out.push_str("\\\\"),
            '\'' => out.push_str("\\'"),
            '\n' => out.push_str("\\n"),
            '\r' => out.push_str("\\r"),
            '\t' => out.push_str("\\t"),
            _ => out.push(c),
        }
    }
    out.push('\'');
    out
}

/// The error a variant field read raises when the current variant does not
/// carry the field.
pub(crate) fn absent(kind: &str, field: &str) -> JsError {
    JsError::new(&format!("{kind} has no attribute '{field}'"))
}

/// A colour channel: an integer in `0..=255`.
pub(crate) fn to_u8(value: f64, name: &str) -> Result<u8, JsError> {
    if value.is_finite() && value.fract() == 0.0 && (0.0..=255.0).contains(&value) {
        Ok(value as u8)
    } else {
        Err(JsError::new(&format!(
            "{name} must be an integer in 0..=255, got {value}"
        )))
    }
}

/// A 32-bit unsigned integer (`u32`).
pub(crate) fn to_u32(value: f64, name: &str) -> Result<u32, JsError> {
    if value.is_finite() && value.fract() == 0.0 && (0.0..=u32::MAX as f64).contains(&value) {
        Ok(value as u32)
    } else {
        Err(JsError::new(&format!(
            "{name} must be an integer in 0..=4294967295, got {value}"
        )))
    }
}

/// A 32-bit signed integer (`i32`).
pub(crate) fn to_i32(value: f64, name: &str) -> Result<i32, JsError> {
    if value.is_finite()
        && value.fract() == 0.0
        && (i32::MIN as f64..=i32::MAX as f64).contains(&value)
    {
        Ok(value as i32)
    } else {
        Err(JsError::new(&format!(
            "{name} must be an integer in {}..={}, got {value}",
            i32::MIN,
            i32::MAX
        )))
    }
}

/// A 64-bit signed integer (`i64`), limited to JavaScript's exact-integer
/// range.
pub(crate) fn to_i64(value: f64, name: &str) -> Result<i64, JsError> {
    if value.is_finite() && value.fract() == 0.0 && value.abs() <= 9_007_199_254_740_991.0 {
        Ok(value as i64)
    } else {
        Err(JsError::new(&format!(
            "{name} must be an integer in ±(2^53 - 1), got {value}"
        )))
    }
}

/// A 64-bit unsigned integer (`u64`), limited to JavaScript's exact-integer
/// range.
pub(crate) fn to_u64(value: f64, name: &str) -> Result<u64, JsError> {
    if value.is_finite() && value.fract() == 0.0 && (0.0..=9_007_199_254_740_991.0).contains(&value)
    {
        Ok(value as u64)
    } else {
        Err(JsError::new(&format!(
            "{name} must be an integer in 0..=2^53-1, got {value}"
        )))
    }
}
