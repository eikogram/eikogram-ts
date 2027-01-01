//! wasm-bindgen wrappers for the projection contract's value types: the
//! `LossReport` every projection carries (faithful or loud) and its
//! `LossEntry` records.

use eikogram::LossReport as CoreLossReport;
use wasm_bindgen::prelude::*;

/// One recorded loss: a stable machine-readable code and a human-readable
/// detail.
#[wasm_bindgen]
#[derive(Clone)]
pub struct LossEntry {
    pub(crate) code: String,
    pub(crate) detail: String,
}

impl LossEntry {
    fn from_core(entry: &::eikogram::LossEntry) -> Self {
        Self {
            code: entry.code.clone(),
            detail: entry.detail.clone(),
        }
    }
}

#[wasm_bindgen]
impl LossEntry {
    /// A recorded loss: its stable `code` and human-readable `detail`.
    #[wasm_bindgen(constructor)]
    pub fn new(code: String, detail: String) -> LossEntry {
        Self { code, detail }
    }

    /// The stable machine-readable loss code (for example
    /// `"unsupported-element"`).
    #[wasm_bindgen(getter)]
    pub fn code(&self) -> String {
        self.code.clone()
    }

    /// The human-readable detail.
    #[wasm_bindgen(getter)]
    pub fn detail(&self) -> String {
        self.detail.clone()
    }

    /// Whether `other` is a `LossEntry` with equal code and detail.
    pub fn equals(&self, other: &LossEntry) -> bool {
        self.code == other.code && self.detail == other.detail
    }

    /// A fresh copy of this entry.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> LossEntry {
        self.clone()
    }

    /// `"<code>: <detail>"`.
    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        format!("{}: {}", self.code, self.detail)
    }
}

/// The report a projection carries: empty when faithful, one entry per loss
/// when loud. It doubles as the projection error: a projection that cannot
/// run answers with a report whose entry explains the failure.
///
/// Mutable: `push()` records one loss and `merge()` appends another
/// report's losses (the Rust `LossReport::push` / `LossReport::merge`).
#[wasm_bindgen]
#[derive(Clone)]
pub struct LossReport {
    inner: CoreLossReport,
}

#[wasm_bindgen]
impl LossReport {
    /// A report holding the given entries in order; with no entries the
    /// report is faithful (the Rust `LossReport::default`).
    #[wasm_bindgen(constructor)]
    pub fn new(entries: Vec<LossEntry>) -> LossReport {
        let mut inner = CoreLossReport::faithful();
        for entry in entries {
            inner.push(entry.code, entry.detail);
        }
        Self { inner }
    }

    /// `LossReport.faithful()` — the report that lost nothing.
    pub fn faithful() -> LossReport {
        Self {
            inner: CoreLossReport::faithful(),
        }
    }

    /// `LossReport.loss(code, detail)` — a one-entry report.
    pub fn loss(code: String, detail: String) -> LossReport {
        Self {
            inner: CoreLossReport::loss(code, detail),
        }
    }

    /// The recorded losses in order (fresh copies on every access).
    #[wasm_bindgen(getter)]
    pub fn entries(&self) -> Vec<LossEntry> {
        self.inner
            .entries()
            .iter()
            .map(LossEntry::from_core)
            .collect()
    }

    /// Whether the projection lost nothing.
    #[wasm_bindgen(getter, js_name = "isFaithful")]
    pub fn is_faithful(&self) -> bool {
        self.inner.is_faithful()
    }

    /// Record one loss.
    pub fn push(&mut self, code: String, detail: String) {
        self.inner.push(code, detail);
    }

    /// Append another report's losses to this one.
    pub fn merge(&mut self, other: &LossReport) {
        self.inner.merge(other.inner.clone());
    }

    /// The number of recorded losses.
    #[wasm_bindgen(js_name = "len")]
    pub fn len_js(&self) -> u32 {
        self.inner.entries().len() as u32
    }

    /// Whether `other` is a `LossReport` with equal entries.
    pub fn equals(&self, other: &LossReport) -> bool {
        self.inner == other.inner
    }

    /// A fresh copy of this report.
    #[wasm_bindgen(js_name = "clone")]
    pub fn clone_js(&self) -> LossReport {
        self.clone()
    }

    /// `"faithful projection"` or `"<code>: <detail>; ..."`.
    #[wasm_bindgen(js_name = "toString")]
    pub fn to_string_js(&self) -> String {
        self.inner.to_string()
    }
}
