//! wasm-bindgen wrapper for the Drawing Model raster reference: an embedded
//! image payload as opaque bytes plus its wire format.

use eikogram::{Raster as CoreRaster, RasterFormat as CoreRasterFormat};
use wasm_bindgen::prelude::*;

use crate::{absent, quoted};

fn raster_format_name(format: &CoreRasterFormat) -> &'static str {
    match format {
        CoreRasterFormat::Png => "png",
        CoreRasterFormat::Jpeg { .. } => "jpeg",
    }
}

fn build(format: &str, payload: Vec<u8>, zero_padded: bool) -> Result<CoreRaster, JsError> {
    match format.to_ascii_lowercase().as_str() {
        "png" => {
            if zero_padded {
                return Err(JsError::new(
                    "zero_padded only applies to the 'jpeg' format",
                ));
            }
            Ok(CoreRaster {
                format: CoreRasterFormat::Png,
                payload,
            })
        }
        "jpeg" => Ok(CoreRaster {
            format: CoreRasterFormat::Jpeg { zero_padded },
            payload,
        }),
        _ => Err(JsError::new(&format!(
            "unknown raster format {format:?} (expected 'png' or 'jpeg')"
        ))),
    }
}

/// An embedded raster payload: opaque bytes plus their format.
///
/// `format` is `"png"` or `"jpeg"`; `zeroPadded` is carried only by JPEG
/// (whether the payload was zero-padded to a triple boundary, a
/// reference-emission quirk). Reading `zeroPadded` on a PNG raster throws an
/// error.
#[wasm_bindgen]
#[derive(Clone)]
pub struct Raster {
    pub(crate) inner: CoreRaster,
}

impl Raster {
    pub(crate) fn from_core(inner: CoreRaster) -> Self {
        Self { inner }
    }
}

#[wasm_bindgen]
impl Raster {
    /// A raster payload: its `format` (`"png"` or `"jpeg"`), the `payload`
    /// bytes, and the JPEG `zeroPadded` flag.
    #[wasm_bindgen(constructor)]
    pub fn new(format: String, payload: Vec<u8>, zero_padded: bool) -> Result<Raster, JsError> {
        Ok(Self::from_core(build(&format, payload, zero_padded)?))
    }

    /// `Raster.png(payload)` — a PNG raster payload.
    pub fn png(payload: Vec<u8>) -> Raster {
        Self::from_core(CoreRaster {
            format: CoreRasterFormat::Png,
            payload,
        })
    }

    /// `Raster.jpeg(payload, zeroPadded)` — a JPEG raster payload.
    pub fn jpeg(payload: Vec<u8>, zero_padded: bool) -> Raster {
        Self::from_core(CoreRaster {
            format: CoreRasterFormat::Jpeg { zero_padded },
            payload,
        })
    }

    /// The payload format: `"png"` or `"jpeg"`.
    #[wasm_bindgen(getter)]
    pub fn format(&self) -> String {
        raster_format_name(&self.inner.format).to_string()
    }

    /// Whether a JPEG payload was zero-padded to a triple boundary.
    #[wasm_bindgen(getter, js_name = "zeroPadded")]
    pub fn zero_padded(&self) -> Result<bool, JsError> {
        match &self.inner.format {
            CoreRasterFormat::Jpeg { zero_padded } => Ok(*zero_padded),
            CoreRasterFormat::Png => Err(absent("png", "zero_padded")),
        }
    }

    /// The payload bytes.
    #[wasm_bindgen(getter)]
    pub fn payload(&self) -> Vec<u8> {
        self.inner.payload.clone()
    }

    /// Whether `other` is a `Raster` with equal format and payload.
    pub fn equals(&self, other: &Raster) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this raster payload.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> Raster {
        self.clone()
    }

    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!(
            "Raster(format={}, payload_bytes={})",
            quoted(raster_format_name(&self.inner.format)),
            self.inner.payload.len()
        )
    }
}
