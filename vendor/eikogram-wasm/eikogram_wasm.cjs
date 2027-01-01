/* @ts-self-types="./eikogram_wasm.d.ts" */

/**
 * A native circular arc form, resolved in device units.
 */
class ArcForm {
    static __wrap(ptr) {
        const obj = Object.create(ArcForm.prototype);
        obj.__wbg_ptr = ptr;
        ArcFormFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ArcFormFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_arcform_free(ptr, 0);
    }
    /**
     * @returns {DeviceRect}
     */
    get arcBox() {
        const ret = wasm.arcform_arcBox(this.__wbg_ptr);
        return DeviceRect.__wrap(ret);
    }
    /**
     * Whether the sweep runs clockwise.
     * @returns {boolean}
     */
    get clockwise() {
        const ret = wasm.arcform_clockwise(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A fresh copy of this arc form.
     * @returns {ArcForm}
     */
    clone() {
        const ret = wasm.arcform_clone(this.__wbg_ptr);
        return ArcForm.__wrap(ret);
    }
    /**
     * @returns {DevicePoint}
     */
    get end() {
        const ret = wasm.arcform_end(this.__wbg_ptr);
        return DevicePoint.__wrap(ret);
    }
    /**
     * Whether `other` is an `ArcForm` with equal values.
     * @param {ArcForm} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, ArcForm);
        const ret = wasm.arcform_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {DevicePoint}
     */
    get finish() {
        const ret = wasm.arcform_finish(this.__wbg_ptr);
        return DevicePoint.__wrap(ret);
    }
    /**
     * The arc family: `"arc"`, `"chord"` or `"pie"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.arcform_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * A native circular arc form: the arc `kind` (`"arc"`, `"chord"` or
     * `"pie"`), the sweep `clockwise` flag, the entry and exit moves
     * (`prefix`, `finish`), the device-space `arcBox`, and the endpoint
     * radials (`start`, `end`).
     * @param {string} kind
     * @param {boolean} clockwise
     * @param {DevicePoint} prefix
     * @param {DevicePoint} finish
     * @param {DeviceRect} arc_box
     * @param {DevicePoint} start
     * @param {DevicePoint} end
     */
    constructor(kind, clockwise, prefix, finish, arc_box, start, end) {
        _assertClass(prefix, DevicePoint);
        _assertClass(finish, DevicePoint);
        _assertClass(arc_box, DeviceRect);
        _assertClass(start, DevicePoint);
        _assertClass(end, DevicePoint);
        const val2 = +clockwise;
        const ptr0 = passStringToWasm0(kind, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.arcform_new(ptr0, len0, val2, prefix.__wbg_ptr, finish.__wbg_ptr, arc_box.__wbg_ptr, start.__wbg_ptr, end.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        ArcFormFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {DevicePoint}
     */
    get prefix() {
        const ret = wasm.arcform_prefix(this.__wbg_ptr);
        return DevicePoint.__wrap(ret);
    }
    /**
     * @returns {DevicePoint}
     */
    get start() {
        const ret = wasm.arcform_start(this.__wbg_ptr);
        return DevicePoint.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.arcform_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) ArcForm.prototype[Symbol.dispose] = ArcForm.prototype.free;
exports.ArcForm = ArcForm;

/**
 * How a drawn shape's paint attaches to its geometry: one value per
 * authoring family.
 */
class Arrangement {
    static __wrap(ptr) {
        const obj = Object.create(Arrangement.prototype);
        obj.__wbg_ptr = ptr;
        ArrangementFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ArrangementFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_arrangement_free(ptr, 0);
    }
    /**
     * `Arrangement.attrMap()` — the attribute-map family.
     * @returns {Arrangement}
     */
    static attrMap() {
        const ret = wasm.arrangement_attrMap();
        return Arrangement.__wrap(ret);
    }
    /**
     * `Arrangement.bareShape()` — the bare shape emission.
     * @returns {Arrangement}
     */
    static bareShape() {
        const ret = wasm.arrangement_bareShape();
        return Arrangement.__wrap(ret);
    }
    /**
     * A fresh copy of this arrangement.
     * @returns {Arrangement}
     */
    clone() {
        const ret = wasm.arrangement_clone(this.__wbg_ptr);
        return Arrangement.__wrap(ret);
    }
    /**
     * `Arrangement.contourOpen(leadingFillSpace)` — an open contour painted
     * stroke-only, with an explicit unfilled fallback.
     * @param {boolean} leading_fill_space
     * @returns {Arrangement}
     */
    static contourOpen(leading_fill_space) {
        const ret = wasm.arrangement_contourOpen(leading_fill_space);
        return Arrangement.__wrap(ret);
    }
    /**
     * `Arrangement.deferredPath()` — a deferred path painted at its closing
     * action.
     * @returns {Arrangement}
     */
    static deferredPath() {
        const ret = wasm.arrangement_deferredPath();
        return Arrangement.__wrap(ret);
    }
    /**
     * Whether `other` is an `Arrangement` of the same family (and flags).
     * @param {Arrangement} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Arrangement);
        const ret = wasm.arrangement_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `Arrangement.formClosed()` — a closed form painted stroke-then-fill
     * with the wide tag close.
     * @returns {Arrangement}
     */
    static formClosed() {
        const ret = wasm.arrangement_formClosed();
        return Arrangement.__wrap(ret);
    }
    /**
     * The authoring family kind.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.arrangement_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The `leadingFillSpace` flag of a `contour_open` arrangement.
     * @returns {boolean}
     */
    get leadingFillSpace() {
        const ret = wasm.arrangement_leadingFillSpace(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * `Arrangement.regionFillFirst()` — a closed region painted fill-first.
     * @returns {Arrangement}
     */
    static regionFillFirst() {
        const ret = wasm.arrangement_regionFillFirst();
        return Arrangement.__wrap(ret);
    }
    /**
     * `Arrangement.regionStrokeFirst()` — a closed region painted
     * stroke-first.
     * @returns {Arrangement}
     */
    static regionStrokeFirst() {
        const ret = wasm.arrangement_regionStrokeFirst();
        return Arrangement.__wrap(ret);
    }
    /**
     * `Arrangement.solidRectFill()` — a solid-filled rectangle expressed as
     * a path.
     * @returns {Arrangement}
     */
    static solidRectFill() {
        const ret = wasm.arrangement_solidRectFill();
        return Arrangement.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.arrangement_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) Arrangement.prototype[Symbol.dispose] = Arrangement.prototype.free;
exports.Arrangement = Arrangement;

/**
 * The provenance rectangle: attribute values in carried textual form.
 */
class BareRect {
    static __wrap(ptr) {
        const obj = Object.create(BareRect.prototype);
        obj.__wbg_ptr = ptr;
        BareRectFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BareRectFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_barerect_free(ptr, 0);
    }
    /**
     * A fresh copy of this rectangle.
     * @returns {BareRect}
     */
    clone() {
        const ret = wasm.barerect_clone(this.__wbg_ptr);
        return BareRect.__wrap(ret);
    }
    /**
     * Whether `other` is a `BareRect` with equal values.
     * @param {BareRect} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, BareRect);
        const ret = wasm.barerect_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {string}
     */
    get fill() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.barerect_fill(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get height() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.barerect_height(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * A provenance rectangle: the `x`, `y`, `width` and `height` attribute
     * values in their carried textual form, plus the `fill` colour in its
     * reference hex form.
     * @param {string} x
     * @param {string} y
     * @param {string} width
     * @param {string} height
     * @param {string} fill
     */
    constructor(x, y, width, height, fill) {
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4;
        try {
            ptr0 = passStringToWasm0(x, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(y, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(width, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passStringToWasm0(height, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = passStringToWasm0(fill, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len4 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.barerect_new(ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4);
        this.__wbg_ptr = ret;
        BareRectFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.barerect_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get width() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.barerect_width(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get x() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.barerect_x(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    get y() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.barerect_y(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) BareRect.prototype[Symbol.dispose] = BareRect.prototype.free;
exports.BareRect = BareRect;

/**
 * The drawing canvas: output dimensions (y-down document pixels) and the
 * preamble anchor applied to all content.
 */
class Canvas {
    static __wrap(ptr) {
        const obj = Object.create(Canvas.prototype);
        obj.__wbg_ptr = ptr;
        CanvasFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CanvasFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_canvas_free(ptr, 0);
    }
    /**
     * Whether the canvas namespace is also declared under its alias.
     * @returns {boolean}
     */
    get aliasNamespace() {
        const ret = wasm.canvas_aliasNamespace(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A fresh copy of this canvas.
     * @returns {Canvas}
     */
    clone() {
        const ret = wasm.canvas_clone(this.__wbg_ptr);
        return Canvas.__wrap(ret);
    }
    /**
     * Whether the canvas's y-range was sign-degenerate and repaired.
     * @returns {boolean}
     */
    get degenerateYRepair() {
        const ret = wasm.canvas_degenerateYRepair(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Whether `other` is a `Canvas` with equal values.
     * @param {Canvas} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Canvas);
        const ret = wasm.canvas_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The canvas height in output units.
     * @returns {number}
     */
    get height() {
        const ret = wasm.canvas_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * The drawing canvas: output `width` and `height`, the preamble anchor,
     * the repair and namespace flags, and the integer
     * device-units-per-canvas-unit `scale`.
     * @param {number} width
     * @param {number} height
     * @param {Preamble} preamble
     * @param {boolean} degenerate_y_repair
     * @param {boolean} alias_namespace
     * @param {number} scale
     */
    constructor(width, height, preamble, degenerate_y_repair, alias_namespace, scale) {
        _assertClass(preamble, Preamble);
        const ret = wasm.canvas_new(width, height, preamble.__wbg_ptr, degenerate_y_repair, alias_namespace, scale);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        CanvasFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The preamble anchor applied to all content.
     * @returns {Preamble}
     */
    get preamble() {
        const ret = wasm.canvas_preamble(this.__wbg_ptr);
        return Preamble.__wrap(ret);
    }
    /**
     * The integer device-units-per-canvas-unit mapping (1 maps coordinates
     * directly).
     * @returns {number}
     */
    get scale() {
        const ret = wasm.canvas_scale(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.canvas_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The canvas width in output units.
     * @returns {number}
     */
    get width() {
        const ret = wasm.canvas_width(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) Canvas.prototype[Symbol.dispose] = Canvas.prototype.free;
exports.Canvas = Canvas;

/**
 * A clip definition: an id plus the clip shape.
 */
class ClipDef {
    static __wrap(ptr) {
        const obj = Object.create(ClipDef.prototype);
        obj.__wbg_ptr = ptr;
        ClipDefFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ClipDefFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_clipdef_free(ptr, 0);
    }
    /**
     * A fresh copy of this clip definition.
     * @returns {ClipDef}
     */
    clone() {
        const ret = wasm.clipdef_clone(this.__wbg_ptr);
        return ClipDef.__wrap(ret);
    }
    /**
     * Whether `other` is a `ClipDef` with equal values.
     * @param {ClipDef} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, ClipDef);
        const ret = wasm.clipdef_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The clip's path geometry.
     * @returns {PathGeometry}
     */
    get geometry() {
        const ret = wasm.clipdef_geometry(this.__wbg_ptr);
        return PathGeometry.__wrap(ret);
    }
    /**
     * @returns {number}
     */
    get id() {
        const ret = wasm.clipdef_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * The clip shape kind: `"bounds"` or `"path"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.clipdef_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * A clip definition: the clip definition `id` and its `shape`.
     * @param {number} id
     * @param {ClipShape} shape
     */
    constructor(id, shape) {
        _assertClass(shape, ClipShape);
        const ret = wasm.clipdef_new(id, shape.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        ClipDefFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The clip shape.
     * @returns {ClipShape}
     */
    get shape() {
        const ret = wasm.clipdef_shape(this.__wbg_ptr);
        return ClipShape.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.clipdef_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) ClipDef.prototype[Symbol.dispose] = ClipDef.prototype.free;
exports.ClipDef = ClipDef;

/**
 * The clip shape: bounds (emitted as the four-corner contour) or carried
 * path geometry.
 *
 * `kind` is `"bounds"` or `"path"`; `geometry` is the carried path
 * geometry in both cases.
 */
class ClipShape {
    static __wrap(ptr) {
        const obj = Object.create(ClipShape.prototype);
        obj.__wbg_ptr = ptr;
        ClipShapeFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ClipShapeFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_clipshape_free(ptr, 0);
    }
    /**
     * `ClipShape.bounds(geometry)` — a clip shape from its bounds geometry.
     * @param {PathGeometry} geometry
     * @returns {ClipShape}
     */
    static bounds(geometry) {
        _assertClass(geometry, PathGeometry);
        const ret = wasm.clipshape_bounds(geometry.__wbg_ptr);
        return ClipShape.__wrap(ret);
    }
    /**
     * A fresh copy of this clip shape.
     * @returns {ClipShape}
     */
    clone() {
        const ret = wasm.clipshape_clone(this.__wbg_ptr);
        return ClipShape.__wrap(ret);
    }
    /**
     * Whether `other` is a `ClipShape` with equal values.
     * @param {ClipShape} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, ClipShape);
        const ret = wasm.clipshape_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The clip's path geometry.
     * @returns {PathGeometry}
     */
    get geometry() {
        const ret = wasm.clipshape_geometry(this.__wbg_ptr);
        return PathGeometry.__wrap(ret);
    }
    /**
     * The clip shape kind: `"bounds"` or `"path"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.clipshape_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `ClipShape.path(geometry)` — a clip shape from carried path geometry.
     * @param {PathGeometry} geometry
     * @returns {ClipShape}
     */
    static path(geometry) {
        _assertClass(geometry, PathGeometry);
        const ret = wasm.clipshape_path(geometry.__wbg_ptr);
        return ClipShape.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.clipshape_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) ClipShape.prototype[Symbol.dispose] = ClipShape.prototype.free;
exports.ClipShape = ClipShape;

/**
 * An opaque sRGB colour carried channel-wise. Alpha is carried by the
 * paint (the fill's, stroke's, or gradient stop's opacity), never by the
 * colour.
 */
class Color {
    static __wrap(ptr) {
        const obj = Object.create(Color.prototype);
        obj.__wbg_ptr = ptr;
        ColorFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ColorFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_color_free(ptr, 0);
    }
    /**
     * `Color.black()` — `(0, 0, 0)`.
     * @returns {Color}
     */
    static black() {
        const ret = wasm.color_black();
        return Color.__wrap(ret);
    }
    /**
     * The blue channel (0-255).
     * @returns {number}
     */
    get blue() {
        const ret = wasm.color_blue(this.__wbg_ptr);
        return ret;
    }
    /**
     * A fresh copy of this colour.
     * @returns {Color}
     */
    clone() {
        const ret = wasm.color_clone(this.__wbg_ptr);
        return Color.__wrap(ret);
    }
    /**
     * Whether `other` is a `Color` with equal channels.
     * @param {Color} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Color);
        const ret = wasm.color_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The green channel (0-255).
     * @returns {number}
     */
    get green() {
        const ret = wasm.color_green(this.__wbg_ptr);
        return ret;
    }
    /**
     * Build a colour from its `red`, `green` and `blue` channels (0-255).
     * @param {number} red
     * @param {number} green
     * @param {number} blue
     */
    constructor(red, green, blue) {
        const ret = wasm.color_new(red, green, blue);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        ColorFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The red channel (0-255).
     * @returns {number}
     */
    get red() {
        const ret = wasm.color_red(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.color_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `Color.white()` — `(255, 255, 255)`.
     * @returns {Color}
     */
    static white() {
        const ret = wasm.color_white();
        return Color.__wrap(ret);
    }
}
if (Symbol.dispose) Color.prototype[Symbol.dispose] = Color.prototype.free;
exports.Color = Color;

/**
 * The resolved device brush: a solid colour or a raster pattern reference.
 */
class DeviceBrush {
    static __wrap(ptr) {
        const obj = Object.create(DeviceBrush.prototype);
        obj.__wbg_ptr = ptr;
        DeviceBrushFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DeviceBrushFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_devicebrush_free(ptr, 0);
    }
    /**
     * A fresh copy of this brush.
     * @returns {DeviceBrush}
     */
    clone() {
        const ret = wasm.devicebrush_clone(this.__wbg_ptr);
        return DeviceBrush.__wrap(ret);
    }
    /**
     * The colour of a `solid` brush.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.devicebrush_color(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Color.__wrap(ret[0]);
    }
    /**
     * Whether `other` is a `DeviceBrush` with equal values.
     * @param {DeviceBrush} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, DeviceBrush);
        const ret = wasm.devicebrush_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The pattern definition `id` of a `pattern` brush.
     * @returns {string}
     */
    get id() {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.devicebrush_id(this.__wbg_ptr);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * `"solid"` or `"pattern"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.devicebrush_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `DeviceBrush.pattern(id)` — a reference to the raster pattern
     * definition `id`.
     * @param {string} id
     * @returns {DeviceBrush}
     */
    static pattern(id) {
        const ptr0 = passStringToWasm0(id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.devicebrush_pattern(ptr0, len0);
        return DeviceBrush.__wrap(ret);
    }
    /**
     * `DeviceBrush.solid(style, color)` — a solid (or null) colour brush.
     * @param {number} style
     * @param {Color} color
     * @returns {DeviceBrush}
     */
    static solid(style, color) {
        _assertClass(color, Color);
        const ret = wasm.devicebrush_solid(style, color.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return DeviceBrush.__wrap(ret[0]);
    }
    /**
     * The style bits of a `solid` brush.
     * @returns {number}
     */
    get style() {
        const ret = wasm.devicebrush_style(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.devicebrush_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) DeviceBrush.prototype[Symbol.dispose] = DeviceBrush.prototype.free;
exports.DeviceBrush = DeviceBrush;

/**
 * The resolved device paint a drawn run selects.
 */
class DevicePaint {
    static __wrap(ptr) {
        const obj = Object.create(DevicePaint.prototype);
        obj.__wbg_ptr = ptr;
        DevicePaintFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DevicePaintFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_devicepaint_free(ptr, 0);
    }
    /**
     * The resolved brush, if any.
     * @returns {DeviceBrush | undefined}
     */
    get brush() {
        const ret = wasm.devicepaint_brush(this.__wbg_ptr);
        return ret === 0 ? undefined : DeviceBrush.__wrap(ret);
    }
    /**
     * A fresh copy of this paint.
     * @returns {DevicePaint}
     */
    clone() {
        const ret = wasm.devicepaint_clone(this.__wbg_ptr);
        return DevicePaint.__wrap(ret);
    }
    /**
     * Whether `other` is a `DevicePaint` with equal values.
     * @param {DevicePaint} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, DevicePaint);
        const ret = wasm.devicepaint_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The miter limit the run sets, if any.
     * @returns {number | undefined}
     */
    get miterLimit() {
        const ret = wasm.devicepaint_miterLimit(this.__wbg_ptr);
        return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
    }
    /**
     * Device paint from its pen, brush and miter limit (all optional).
     * @param {DevicePen | null} [pen]
     * @param {DeviceBrush | null} [brush]
     * @param {number | null} [miter_limit]
     */
    constructor(pen, brush, miter_limit) {
        const val3 = +(isLikeNone(miter_limit) ? Number.MAX_SAFE_INTEGER : Math.fround(miter_limit));
        let ptr0 = 0, ptr1 = 0;
        try {
            if (!isLikeNone(pen)) {
                _assertClass(pen, DevicePen);
                ptr0 = pen.__destroy_into_raw();
            }
            if (!isLikeNone(brush)) {
                _assertClass(brush, DeviceBrush);
                ptr1 = brush.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr1) wasm.__wbg_devicebrush_free(ptr1, 1);
            if (ptr0) wasm.__wbg_devicepen_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.devicepaint_new(ptr0, ptr1, val3);
        this.__wbg_ptr = ret;
        DevicePaintFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The resolved pen, if any.
     * @returns {DevicePen | undefined}
     */
    get pen() {
        const ret = wasm.devicepaint_pen(this.__wbg_ptr);
        return ret === 0 ? undefined : DevicePen.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.devicepaint_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) DevicePaint.prototype[Symbol.dispose] = DevicePaint.prototype.free;
exports.DevicePaint = DevicePaint;

/**
 * The resolved device pen: style bits, width and colour.
 */
class DevicePen {
    static __wrap(ptr) {
        const obj = Object.create(DevicePen.prototype);
        obj.__wbg_ptr = ptr;
        DevicePenFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DevicePenFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_devicepen_free(ptr, 0);
    }
    /**
     * A fresh copy of this pen.
     * @returns {DevicePen}
     */
    clone() {
        const ret = wasm.devicepen_clone(this.__wbg_ptr);
        return DevicePen.__wrap(ret);
    }
    /**
     * The pen colour.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.devicepen_color(this.__wbg_ptr);
        return Color.__wrap(ret);
    }
    /**
     * Whether `other` is a `DevicePen` with equal values.
     * @param {DevicePen} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, DevicePen);
        const ret = wasm.devicepen_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A device pen from its style bits, width and colour.
     * @param {number} style
     * @param {DevicePoint} width
     * @param {Color} color
     */
    constructor(style, width, color) {
        _assertClass(width, DevicePoint);
        _assertClass(color, Color);
        const ret = wasm.devicepen_new(style, width.__wbg_ptr, color.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        DevicePenFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The pen style bits.
     * @returns {number}
     */
    get style() {
        const ret = wasm.devicepen_style(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.devicepen_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The pen width in device units.
     * @returns {DevicePoint}
     */
    get width() {
        const ret = wasm.devicepen_width(this.__wbg_ptr);
        return DevicePoint.__wrap(ret);
    }
}
if (Symbol.dispose) DevicePen.prototype[Symbol.dispose] = DevicePen.prototype.free;
exports.DevicePen = DevicePen;

/**
 * A device-space point (resolved record coordinates).
 */
class DevicePoint {
    static __wrap(ptr) {
        const obj = Object.create(DevicePoint.prototype);
        obj.__wbg_ptr = ptr;
        DevicePointFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DevicePointFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_devicepoint_free(ptr, 0);
    }
    /**
     * A fresh copy of this point.
     * @returns {DevicePoint}
     */
    clone() {
        const ret = wasm.devicepoint_clone(this.__wbg_ptr);
        return DevicePoint.__wrap(ret);
    }
    /**
     * Whether `other` is a `DevicePoint` with equal coordinates.
     * @param {DevicePoint} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, DevicePoint);
        const ret = wasm.devicepoint_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A device-space point from its integer coordinates.
     * @param {number} x
     * @param {number} y
     */
    constructor(x, y) {
        const ret = wasm.devicepoint_new(x, y);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        DevicePointFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.devicepoint_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    get x() {
        const ret = wasm.devicepoint_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get y() {
        const ret = wasm.devicepoint_y(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) DevicePoint.prototype[Symbol.dispose] = DevicePoint.prototype.free;
exports.DevicePoint = DevicePoint;

/**
 * A device-space rectangle (resolved record coordinates).
 */
class DeviceRect {
    static __wrap(ptr) {
        const obj = Object.create(DeviceRect.prototype);
        obj.__wbg_ptr = ptr;
        DeviceRectFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DeviceRectFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_devicerect_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get bottom() {
        const ret = wasm.devicerect_bottom(this.__wbg_ptr);
        return ret;
    }
    /**
     * A fresh copy of this rectangle.
     * @returns {DeviceRect}
     */
    clone() {
        const ret = wasm.devicerect_clone(this.__wbg_ptr);
        return DeviceRect.__wrap(ret);
    }
    /**
     * Whether `other` is a `DeviceRect` with equal edges.
     * @param {DeviceRect} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, DeviceRect);
        const ret = wasm.devicerect_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    get left() {
        const ret = wasm.devicerect_left(this.__wbg_ptr);
        return ret;
    }
    /**
     * A device-space rectangle from its integer edges.
     * @param {number} left
     * @param {number} top
     * @param {number} right
     * @param {number} bottom
     */
    constructor(left, top, right, bottom) {
        const ret = wasm.devicerect_new(left, top, right, bottom);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        DeviceRectFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {number}
     */
    get right() {
        const ret = wasm.devicerect_right(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.devicerect_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    get top() {
        const ret = wasm.devicerect_top(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) DeviceRect.prototype[Symbol.dispose] = DeviceRect.prototype.free;
exports.DeviceRect = DeviceRect;

/**
 * A drawn run: geometry, paint and the authoring arrangement, plus the
 * run's resolved lowering facts (origin, scale override, clip bracket,
 * clip join, world transform, provenance, and device paint).
 *
 * The constructor defaults are the Rust `Draw::default()`: an empty paint,
 * the `region_fill_first` arrangement, a zero-size rectangle shape, and
 * every optional fact absent.
 */
class Draw {
    static __wrap(ptr) {
        const obj = Object.create(Draw.prototype);
        obj.__wbg_ptr = ptr;
        DrawFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DrawFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_draw_free(ptr, 0);
    }
    /**
     * How the paint attaches to the geometry.
     * @returns {Arrangement}
     */
    get arrangement() {
        const ret = wasm.draw_arrangement(this.__wbg_ptr);
        return Arrangement.__wrap(ret);
    }
    /**
     * The drawn geometry.
     * @returns {DrawBody}
     */
    get body() {
        const ret = wasm.draw_body(this.__wbg_ptr);
        return DrawBody.__wrap(ret);
    }
    /**
     * The rectangular clip bracket wrapped around this run alone, if any.
     * @returns {DeviceRect | undefined}
     */
    get clipBracket() {
        const ret = wasm.draw_clipBracket(this.__wbg_ptr);
        return ret === 0 ? undefined : DeviceRect.__wrap(ret);
    }
    /**
     * Whether the run joins the previous run's clip bracket.
     * @returns {boolean}
     */
    get clipJoin() {
        const ret = wasm.draw_clipJoin(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A fresh copy of this drawn run.
     * @returns {Draw}
     */
    clone() {
        const ret = wasm.draw_clone(this.__wbg_ptr);
        return Draw.__wrap(ret);
    }
    /**
     * The run's resolved device paint, if any.
     * @returns {DevicePaint | undefined}
     */
    get devicePaint() {
        const ret = wasm.draw_devicePaint(this.__wbg_ptr);
        return ret === 0 ? undefined : DevicePaint.__wrap(ret);
    }
    /**
     * Whether `other` is a `Draw` with equal values.
     * @param {Draw} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Draw);
        const ret = wasm.draw_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A drawn run from its paint, arrangement, body, and optional lowering
     * facts.
     * @param {PathPaint | null | undefined} paint
     * @param {Arrangement | null | undefined} arrangement
     * @param {DrawBody | null | undefined} body
     * @param {DevicePoint | null | undefined} origin
     * @param {number | null | undefined} scale
     * @param {DeviceRect | null | undefined} clip_bracket
     * @param {boolean} clip_join
     * @param {Matrix | null} [world_transform]
     * @param {Provenance | null} [provenance]
     * @param {DevicePaint | null} [device_paint]
     */
    constructor(paint, arrangement, body, origin, scale, clip_bracket, clip_join, world_transform, provenance, device_paint) {
        const val9 = +(isLikeNone(scale) ? 0 : scale);
        const val10 = +clip_join;
        let ptr0 = 0, ptr1 = 0, ptr2 = 0, ptr3 = 0, ptr4 = 0, ptr5 = 0, ptr6 = 0, ptr7 = 0;
        try {
            if (!isLikeNone(paint)) {
                _assertClass(paint, PathPaint);
                ptr0 = paint.__destroy_into_raw();
            }
            if (!isLikeNone(arrangement)) {
                _assertClass(arrangement, Arrangement);
                ptr1 = arrangement.__destroy_into_raw();
            }
            if (!isLikeNone(body)) {
                _assertClass(body, DrawBody);
                ptr2 = body.__destroy_into_raw();
            }
            if (!isLikeNone(origin)) {
                _assertClass(origin, DevicePoint);
                ptr3 = origin.__destroy_into_raw();
            }
            if (!isLikeNone(clip_bracket)) {
                _assertClass(clip_bracket, DeviceRect);
                ptr4 = clip_bracket.__destroy_into_raw();
            }
            if (!isLikeNone(world_transform)) {
                _assertClass(world_transform, Matrix);
                ptr5 = world_transform.__destroy_into_raw();
            }
            if (!isLikeNone(provenance)) {
                _assertClass(provenance, Provenance);
                ptr6 = provenance.__destroy_into_raw();
            }
            if (!isLikeNone(device_paint)) {
                _assertClass(device_paint, DevicePaint);
                ptr7 = device_paint.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr7) wasm.__wbg_devicepaint_free(ptr7, 1);
            if (ptr6) wasm.__wbg_provenance_free(ptr6, 1);
            if (ptr5) wasm.__wbg_matrix_free(ptr5, 1);
            if (ptr4) wasm.__wbg_devicerect_free(ptr4, 1);
            if (ptr3) wasm.__wbg_devicepoint_free(ptr3, 1);
            if (ptr2) wasm.__wbg_drawbody_free(ptr2, 1);
            if (ptr1) wasm.__wbg_arrangement_free(ptr1, 1);
            if (ptr0) wasm.__wbg_pathpaint_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.draw_new(ptr0, ptr1, ptr2, ptr3, !isLikeNone(scale), val9, ptr4, val10, ptr5, ptr6, ptr7);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        DrawFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The device-space local origin the run's coordinates are relative to.
     * @returns {DevicePoint | undefined}
     */
    get origin() {
        const ret = wasm.draw_origin(this.__wbg_ptr);
        return ret === 0 ? undefined : DevicePoint.__wrap(ret);
    }
    /**
     * The run's paint: fill, stroke and clip reference.
     * @returns {PathPaint}
     */
    get paint() {
        const ret = wasm.draw_paint(this.__wbg_ptr);
        return PathPaint.__wrap(ret);
    }
    /**
     * The run's carried provenance payload, if any.
     * @returns {Provenance | undefined}
     */
    get provenance() {
        const ret = wasm.draw_provenance(this.__wbg_ptr);
        return ret === 0 ? undefined : Provenance.__wrap(ret);
    }
    /**
     * The run's device-unit scale override, if any.
     * @returns {number | undefined}
     */
    get scale() {
        const ret = wasm.draw_scale(this.__wbg_ptr);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.draw_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The world transform the run applies to its own geometry, if any.
     * @returns {Matrix | undefined}
     */
    get worldTransform() {
        const ret = wasm.draw_worldTransform(this.__wbg_ptr);
        return ret === 0 ? undefined : Matrix.__wrap(ret);
    }
}
if (Symbol.dispose) Draw.prototype[Symbol.dispose] = Draw.prototype.free;
exports.Draw = Draw;

/**
 * The drawn geometry of a run: `"shape"`, `"path"`, `"text"`, `"image"` or
 * `"bare_rect"`.
 *
 * The payload fields are attributes of the matching kind; reading a field
 * the kind does not carry throws an error.
 */
class DrawBody {
    static __wrap(ptr) {
        const obj = Object.create(DrawBody.prototype);
        obj.__wbg_ptr = ptr;
        DrawBodyFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DrawBodyFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_drawbody_free(ptr, 0);
    }
    /**
     * The provenance `bareRect` of a `bare_rect` body.
     * @returns {BareRect}
     */
    get bareRect() {
        const ret = wasm.drawbody_bareRect(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return BareRect.__wrap(ret[0]);
    }
    /**
     * A fresh copy of this body.
     * @returns {DrawBody}
     */
    clone() {
        const ret = wasm.drawbody_clone(this.__wbg_ptr);
        return DrawBody.__wrap(ret);
    }
    /**
     * Whether `other` is a `DrawBody` with equal values.
     * @param {DrawBody} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, DrawBody);
        const ret = wasm.drawbody_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `DrawBody.fromBareRect(rect)` — a provenance bare-rectangle body.
     * @param {BareRect} rect
     * @returns {DrawBody}
     */
    static fromBareRect(rect) {
        _assertClass(rect, BareRect);
        const ret = wasm.drawbody_fromBareRect(rect.__wbg_ptr);
        return DrawBody.__wrap(ret);
    }
    /**
     * `DrawBody.fromImage(image)` — a placed embedded image body.
     * @param {ImageDraw} image
     * @returns {DrawBody}
     */
    static fromImage(image) {
        _assertClass(image, ImageDraw);
        const ret = wasm.drawbody_fromImage(image.__wbg_ptr);
        return DrawBody.__wrap(ret);
    }
    /**
     * `DrawBody.fromPath(path)` — a drawn path body.
     * @param {PathDraw} path
     * @returns {DrawBody}
     */
    static fromPath(path) {
        _assertClass(path, PathDraw);
        const ret = wasm.drawbody_fromPath(path.__wbg_ptr);
        return DrawBody.__wrap(ret);
    }
    /**
     * `DrawBody.fromShape(shape)` — a drawn shape body.
     * @param {ShapeDraw} shape
     * @returns {DrawBody}
     */
    static fromShape(shape) {
        _assertClass(shape, ShapeDraw);
        const ret = wasm.drawbody_fromShape(shape.__wbg_ptr);
        return DrawBody.__wrap(ret);
    }
    /**
     * `DrawBody.fromText(text)` — a drawn text body.
     * @param {TextDraw} text
     * @returns {DrawBody}
     */
    static fromText(text) {
        _assertClass(text, TextDraw);
        const ret = wasm.drawbody_fromText(text.__wbg_ptr);
        return DrawBody.__wrap(ret);
    }
    /**
     * The `image` draw of an `image` body.
     * @returns {ImageDraw}
     */
    get image() {
        const ret = wasm.drawbody_image(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ImageDraw.__wrap(ret[0]);
    }
    /**
     * The body kind.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.drawbody_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The `path` of a `path` body.
     * @returns {PathDraw}
     */
    get path() {
        const ret = wasm.drawbody_path(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return PathDraw.__wrap(ret[0]);
    }
    /**
     * The `shape` of a `shape` body.
     * @returns {ShapeDraw}
     */
    get shape() {
        const ret = wasm.drawbody_shape(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ShapeDraw.__wrap(ret[0]);
    }
    /**
     * The `text` run of a `text` body.
     * @returns {TextDraw}
     */
    get text() {
        const ret = wasm.drawbody_text(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return TextDraw.__wrap(ret[0]);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.drawbody_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) DrawBody.prototype[Symbol.dispose] = DrawBody.prototype.free;
exports.DrawBody = DrawBody;

/**
 * The drawing: canvas plus ordered display list.
 *
 * Mutable: `push(item)` and `extend(items)` append display-list items (the
 * Rust `Drawing::items` vector). `items` returns fresh copies of the
 * current items.
 */
class Drawing {
    static __wrap(ptr) {
        const obj = Object.create(Drawing.prototype);
        obj.__wbg_ptr = ptr;
        DrawingFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DrawingFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_drawing_free(ptr, 0);
    }
    /**
     * The drawing canvas: output dimensions and the preamble anchor.
     * @returns {Canvas}
     */
    get canvas() {
        const ret = wasm.drawing_canvas(this.__wbg_ptr);
        return Canvas.__wrap(ret);
    }
    /**
     * A fresh copy of this drawing.
     * @returns {Drawing}
     */
    clone() {
        const ret = wasm.drawing_clone(this.__wbg_ptr);
        return Drawing.__wrap(ret);
    }
    /**
     * Whether `other` is a `Drawing` with equal canvas and items.
     * @param {Drawing} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Drawing);
        const ret = wasm.drawing_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Append several display-list items.
     * @param {Item[]} items
     */
    extend(items) {
        const ptr0 = passArrayJsValueToWasm0(items, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.drawing_extend(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * The ordered display list: transform groups, definitions, clips and
     * drawn runs.
     * @returns {Item[]}
     */
    get items() {
        const ret = wasm.drawing_items(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * The number of display-list items.
     * @returns {number}
     */
    len() {
        const ret = wasm.drawing_len(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * A drawing on the given `canvas`, with the given display-list `items`.
     * @param {Canvas} canvas
     * @param {Item[]} items
     */
    constructor(canvas, items) {
        _assertClass(canvas, Canvas);
        const ptr0 = passArrayJsValueToWasm0(items, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.drawing_new(canvas.__wbg_ptr, ptr0, len0);
        this.__wbg_ptr = ret;
        DrawingFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Append one display-list item.
     * @param {Item} item
     */
    push(item) {
        _assertClass(item, Item);
        wasm.drawing_push(this.__wbg_ptr, item.__wbg_ptr);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.drawing_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) Drawing.prototype[Symbol.dispose] = Drawing.prototype.free;
exports.Drawing = Drawing;

/**
 * A fill: the paint style plus its opacity. The opacity multiplies the
 * style's own alpha (a gradient's stop alpha, or a solid colour's implicit
 * opaque alpha); `1.0` is fully opaque, the default.
 */
class Fill {
    static __wrap(ptr) {
        const obj = Object.create(Fill.prototype);
        obj.__wbg_ptr = ptr;
        FillFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        FillFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_fill_free(ptr, 0);
    }
    /**
     * A fresh copy of this fill.
     * @returns {Fill}
     */
    clone() {
        const ret = wasm.fill_clone(this.__wbg_ptr);
        return Fill.__wrap(ret);
    }
    /**
     * The `color` of a `"solid"` fill.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.fill_color(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Color.__wrap(ret[0]);
    }
    /**
     * Whether `other` is a `Fill` with equal style and opacity.
     * @param {Fill} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Fill);
        const ret = wasm.fill_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `Fill.fromGradient(gradient)` — a gradient fill (the Rust
     * `Fill::gradient`).
     * @param {Gradient} gradient
     * @returns {Fill}
     */
    static fromGradient(gradient) {
        _assertClass(gradient, Gradient);
        const ret = wasm.fill_fromGradient(gradient.__wbg_ptr);
        return Fill.__wrap(ret);
    }
    /**
     * The `gradient` of a `"gradient"` fill.
     * @returns {Gradient}
     */
    get gradient() {
        const ret = wasm.fill_gradient(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Gradient.__wrap(ret[0]);
    }
    /**
     * The pattern definition `id` of a `"pattern"` or `"hatch"` fill.
     * @returns {string}
     */
    get id() {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.fill_id(this.__wbg_ptr);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * The fill style kind: `"none"`, `"solid"`, `"pattern"`, `"hatch"` or
     * `"gradient"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.fill_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * A fill from its style and opacity (the TypeScript wrapper defaults
     * the opacity to `1.0`, fully opaque).
     * @param {FillStyle} style
     * @param {number} opacity
     */
    constructor(style, opacity) {
        _assertClass(style, FillStyle);
        const ret = wasm.fill_new(style.__wbg_ptr, opacity);
        this.__wbg_ptr = ret;
        FillFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * `Fill.none()` — the unfilled fill.
     * @returns {Fill}
     */
    static none() {
        const ret = wasm.fill_none();
        return Fill.__wrap(ret);
    }
    /**
     * The fill opacity (`0.0..=1.0`).
     * @returns {number}
     */
    get opacity() {
        const ret = wasm.fill_opacity(this.__wbg_ptr);
        return ret;
    }
    /**
     * `Fill.solid(color)` — a solid colour fill.
     * @param {Color} color
     * @returns {Fill}
     */
    static solid(color) {
        _assertClass(color, Color);
        const ret = wasm.fill_solid(color.__wbg_ptr);
        return Fill.__wrap(ret);
    }
    /**
     * The fill style.
     * @returns {FillStyle}
     */
    get style() {
        const ret = wasm.fill_style(this.__wbg_ptr);
        return FillStyle.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.fill_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The fill with the given opacity (`0.0..=1.0`); returns a new `Fill`
     * (the Rust `Fill::with_opacity`).
     * @param {number} opacity
     * @returns {Fill}
     */
    withOpacity(opacity) {
        const ret = wasm.fill_withOpacity(this.__wbg_ptr, opacity);
        return Fill.__wrap(ret);
    }
}
if (Symbol.dispose) Fill.prototype[Symbol.dispose] = Fill.prototype.free;
exports.Fill = Fill;

/**
 * A fill style: no paint, a solid colour, a reference to a defined raster
 * or hatch pattern, or a gradient.
 *
 * `kind` is `"none"`, `"solid"`, `"pattern"` (the Rust `PatternRef`),
 * `"hatch"` (the Rust `HatchRef`) or `"gradient"`. The payload fields are
 * attributes of the matching kind; reading a field the kind does not carry
 * throws an error.
 */
class FillStyle {
    static __wrap(ptr) {
        const obj = Object.create(FillStyle.prototype);
        obj.__wbg_ptr = ptr;
        FillStyleFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        FillStyleFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_fillstyle_free(ptr, 0);
    }
    /**
     * A fresh copy of this fill style.
     * @returns {FillStyle}
     */
    clone() {
        const ret = wasm.fillstyle_clone(this.__wbg_ptr);
        return FillStyle.__wrap(ret);
    }
    /**
     * The `color` of a `"solid"` fill.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.fillstyle_color(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Color.__wrap(ret[0]);
    }
    /**
     * Whether `other` is a `FillStyle` with equal values.
     * @param {FillStyle} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, FillStyle);
        const ret = wasm.fillstyle_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `FillStyle.fromGradient(gradient)` — a linear or radial gradient fill
     * (the Rust `FillStyle::Gradient`).
     * @param {Gradient} gradient
     * @returns {FillStyle}
     */
    static fromGradient(gradient) {
        _assertClass(gradient, Gradient);
        const ret = wasm.fillstyle_fromGradient(gradient.__wbg_ptr);
        return FillStyle.__wrap(ret);
    }
    /**
     * The `gradient` of a `"gradient"` fill.
     * @returns {Gradient}
     */
    get gradient() {
        const ret = wasm.fillstyle_gradient(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Gradient.__wrap(ret[0]);
    }
    /**
     * `FillStyle.hatchRef(id)` — a fill through the hatch pattern
     * definition `id`.
     * @param {string} id
     * @returns {FillStyle}
     */
    static hatchRef(id) {
        const ptr0 = passStringToWasm0(id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.fillstyle_hatchRef(ptr0, len0);
        return FillStyle.__wrap(ret);
    }
    /**
     * The pattern definition `id` of a `"pattern"` or `"hatch"` fill.
     * @returns {string}
     */
    get id() {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.fillstyle_id(this.__wbg_ptr);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * The style kind: `"none"`, `"solid"`, `"pattern"`, `"hatch"` or
     * `"gradient"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.fillstyle_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `FillStyle.none()` — no paint.
     * @returns {FillStyle}
     */
    static none() {
        const ret = wasm.fillstyle_none();
        return FillStyle.__wrap(ret);
    }
    /**
     * `FillStyle.patternRef(id)` — a fill through the raster pattern
     * definition `id`.
     * @param {string} id
     * @returns {FillStyle}
     */
    static patternRef(id) {
        const ptr0 = passStringToWasm0(id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.fillstyle_patternRef(ptr0, len0);
        return FillStyle.__wrap(ret);
    }
    /**
     * `FillStyle.solid(color)` — a solid colour fill.
     * @param {Color} color
     * @returns {FillStyle}
     */
    static solid(color) {
        _assertClass(color, Color);
        const ret = wasm.fillstyle_solid(color.__wbg_ptr);
        return FillStyle.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.fillstyle_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) FillStyle.prototype[Symbol.dispose] = FillStyle.prototype.free;
exports.FillStyle = FillStyle;

/**
 * A gradient fill: the geometry, the coordinate units, the spread rule, an
 * optional coordinate transform, and the ordered colour stops.
 *
 * The Rust `GradientKind` geometry is flattened into this class: `kind` is
 * `"linear"` or `"radial"`; `start`/`end` belong to `"linear"`,
 * `center`/`radius`/`focal`/`focalRadius` to `"radial"`. Reading a field
 * the kind does not carry throws an error.
 */
class Gradient {
    static __wrap(ptr) {
        const obj = Object.create(Gradient.prototype);
        obj.__wbg_ptr = ptr;
        GradientFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        GradientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_gradient_free(ptr, 0);
    }
    /**
     * The outer circle `center` of a `"radial"` gradient.
     * @returns {GradientPoint}
     */
    get center() {
        const ret = wasm.gradient_center(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return GradientPoint.__wrap(ret[0]);
    }
    /**
     * A fresh copy of this gradient.
     * @returns {Gradient}
     */
    clone() {
        const ret = wasm.gradient_clone(this.__wbg_ptr);
        return Gradient.__wrap(ret);
    }
    /**
     * The linear axis `end` point (of a `"linear"` gradient).
     * @returns {GradientPoint}
     */
    get end() {
        const ret = wasm.gradient_end(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return GradientPoint.__wrap(ret[0]);
    }
    /**
     * Whether `other` is a `Gradient` with equal values.
     * @param {Gradient} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Gradient);
        const ret = wasm.gradient_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The optional focal circle `focalRadius` of a `"radial"` gradient.
     * @returns {number | undefined}
     */
    get focalRadius() {
        const ret = wasm.gradient_focalRadius(this.__wbg_ptr);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * The optional focal circle `focal` point of a `"radial"` gradient.
     * @returns {GradientPoint | undefined}
     */
    get focal() {
        const ret = wasm.gradient_focal(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] === 0 ? undefined : GradientPoint.__wrap(ret[0]);
    }
    /**
     * The gradient kind: `"linear"` or `"radial"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.gradient_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `Gradient.linear(start, end, stops, units, spread, transform)` — a
     * linear gradient from `start` to `end`.
     * @param {GradientPoint} start
     * @param {GradientPoint} end
     * @param {GradientStop[]} stops
     * @param {string} units
     * @param {string} spread
     * @param {Matrix | null} [transform]
     * @returns {Gradient}
     */
    static linear(start, end, stops, units, spread, transform) {
        _assertClass(start, GradientPoint);
        _assertClass(end, GradientPoint);
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3 = 0;
        try {
            ptr0 = passArrayJsValueToWasm0(stops, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(units, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(spread, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            if (!isLikeNone(transform)) {
                _assertClass(transform, Matrix);
                ptr3 = transform.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr3) wasm.__wbg_matrix_free(ptr3, 1);
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__externref_drop_slice(ptr0, len0); wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        const ret = wasm.gradient_linear(start.__wbg_ptr, end.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Gradient.__wrap(ret[0]);
    }
    /**
     * `Gradient.radial(center, radius, stops, focal, focalRadius, units,
     * spread, transform)` — a radial gradient with an optional focal
     * circle.
     * @param {GradientPoint} center
     * @param {number} radius
     * @param {GradientStop[]} stops
     * @param {GradientPoint | null | undefined} focal
     * @param {number | null | undefined} focal_radius
     * @param {string} units
     * @param {string} spread
     * @param {Matrix | null} [transform]
     * @returns {Gradient}
     */
    static radial(center, radius, stops, focal, focal_radius, units, spread, transform) {
        _assertClass(center, GradientPoint);
        const val6 = +radius;
        const val7 = +(isLikeNone(focal_radius) ? 0 : focal_radius);
        let ptr0, len0, ptr1 = 0, ptr2, len2, ptr3, len3, ptr4 = 0;
        try {
            ptr0 = passArrayJsValueToWasm0(stops, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            if (!isLikeNone(focal)) {
                _assertClass(focal, GradientPoint);
                ptr1 = focal.__destroy_into_raw();
            }
            ptr2 = passStringToWasm0(units, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passStringToWasm0(spread, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
            if (!isLikeNone(transform)) {
                _assertClass(transform, Matrix);
                ptr4 = transform.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr4) wasm.__wbg_matrix_free(ptr4, 1);
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) wasm.__wbg_gradientpoint_free(ptr1, 1);
            if (ptr0) { wasm.__externref_drop_slice(ptr0, len0); wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        const ret = wasm.gradient_radial(center.__wbg_ptr, val6, ptr0, len0, ptr1, !isLikeNone(focal_radius), val7, ptr2, len2, ptr3, len3, ptr4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Gradient.__wrap(ret[0]);
    }
    /**
     * The outer circle `radius` of a `"radial"` gradient.
     * @returns {number}
     */
    get radius() {
        const ret = wasm.gradient_radius(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * How the gradient behaves outside its span: `"pad"`, `"reflect"` or
     * `"repeat"`.
     * @returns {string}
     */
    get spread() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.gradient_spread(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The linear axis `start` point (of a `"linear"` gradient).
     * @returns {GradientPoint}
     */
    get start() {
        const ret = wasm.gradient_start(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return GradientPoint.__wrap(ret[0]);
    }
    /**
     * The ordered colour stops.
     * @returns {GradientStop[]}
     */
    get stops() {
        const ret = wasm.gradient_stops(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.gradient_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The coordinate transform applied to the gradient's geometry, if any.
     * @returns {Matrix | undefined}
     */
    get transform() {
        const ret = wasm.gradient_transform(this.__wbg_ptr);
        return ret === 0 ? undefined : Matrix.__wrap(ret);
    }
    /**
     * The coordinate space: `"object_bounding_box"` or
     * `"user_space_on_use"`.
     * @returns {string}
     */
    get units() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.gradient_units(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) Gradient.prototype[Symbol.dispose] = Gradient.prototype.free;
exports.Gradient = Gradient;

/**
 * A 2D point in a gradient's coordinate space (units carried by the
 * gradient).
 */
class GradientPoint {
    static __wrap(ptr) {
        const obj = Object.create(GradientPoint.prototype);
        obj.__wbg_ptr = ptr;
        GradientPointFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        GradientPointFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_gradientpoint_free(ptr, 0);
    }
    /**
     * A fresh copy of this point.
     * @returns {GradientPoint}
     */
    clone() {
        const ret = wasm.gradientpoint_clone(this.__wbg_ptr);
        return GradientPoint.__wrap(ret);
    }
    /**
     * Whether `other` is a `GradientPoint` with equal coordinates.
     * @param {GradientPoint} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, GradientPoint);
        const ret = wasm.gradientpoint_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Build a gradient coordinate-space point.
     * @param {number} x
     * @param {number} y
     */
    constructor(x, y) {
        const ret = wasm.gradientpoint_new(x, y);
        this.__wbg_ptr = ret;
        GradientPointFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.gradientpoint_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The x coordinate.
     * @returns {number}
     */
    get x() {
        const ret = wasm.gradientpoint_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * The y coordinate.
     * @returns {number}
     */
    get y() {
        const ret = wasm.gradientpoint_y(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) GradientPoint.prototype[Symbol.dispose] = GradientPoint.prototype.free;
exports.GradientPoint = GradientPoint;

/**
 * One gradient colour stop: a position along the gradient (`0.0..=1.0`)
 * and the stop's colour with its alpha (`0.0..=1.0`, `1.0` fully opaque).
 */
class GradientStop {
    static __wrap(ptr) {
        const obj = Object.create(GradientStop.prototype);
        obj.__wbg_ptr = ptr;
        GradientStopFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    static __unwrap(jsValue) {
        if (!(jsValue instanceof GradientStop)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        GradientStopFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_gradientstop_free(ptr, 0);
    }
    /**
     * The stop alpha (`0.0..=1.0`).
     * @returns {number}
     */
    get alpha() {
        const ret = wasm.gradientstop_alpha(this.__wbg_ptr);
        return ret;
    }
    /**
     * A fresh copy of this stop.
     * @returns {GradientStop}
     */
    clone() {
        const ret = wasm.gradientstop_clone(this.__wbg_ptr);
        return GradientStop.__wrap(ret);
    }
    /**
     * The stop colour.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.gradientstop_color(this.__wbg_ptr);
        return Color.__wrap(ret);
    }
    /**
     * Whether `other` is a `GradientStop` with equal values.
     * @param {GradientStop} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, GradientStop);
        const ret = wasm.gradientstop_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A stop at the given offset, colour, and alpha (alpha defaults to
     * `1.0`, fully opaque in the TypeScript wrapper).
     * @param {number} offset
     * @param {Color} color
     * @param {number} alpha
     */
    constructor(offset, color, alpha) {
        _assertClass(color, Color);
        const ret = wasm.gradientstop_new(offset, color.__wbg_ptr, alpha);
        this.__wbg_ptr = ret;
        GradientStopFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The stop position along the gradient (`0.0..=1.0`).
     * @returns {number}
     */
    get offset() {
        const ret = wasm.gradientstop_offset(this.__wbg_ptr);
        return ret;
    }
    /**
     * `GradientStop.opaque(offset, color)` — an opaque stop at the given
     * offset.
     * @param {number} offset
     * @param {Color} color
     * @returns {GradientStop}
     */
    static opaque(offset, color) {
        _assertClass(color, Color);
        const ret = wasm.gradientstop_opaque(offset, color.__wbg_ptr);
        return GradientStop.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.gradientstop_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) GradientStop.prototype[Symbol.dispose] = GradientStop.prototype.free;
exports.GradientStop = GradientStop;

/**
 * A hatch pattern definition: the tile geometry drawn in the hatch colour
 * over an optional background.
 */
class HatchPatternDef {
    static __wrap(ptr) {
        const obj = Object.create(HatchPatternDef.prototype);
        obj.__wbg_ptr = ptr;
        HatchPatternDefFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        HatchPatternDefFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_hatchpatterndef_free(ptr, 0);
    }
    /**
     * @returns {Color | undefined}
     */
    get background() {
        const ret = wasm.hatchpatterndef_background(this.__wbg_ptr);
        return ret === 0 ? undefined : Color.__wrap(ret);
    }
    /**
     * A fresh copy of this definition.
     * @returns {HatchPatternDef}
     */
    clone() {
        const ret = wasm.hatchpatterndef_clone(this.__wbg_ptr);
        return HatchPatternDef.__wrap(ret);
    }
    /**
     * Whether `other` is a `HatchPatternDef` with equal values.
     * @param {HatchPatternDef} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, HatchPatternDef);
        const ret = wasm.hatchpatterndef_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {Color}
     */
    get foreground() {
        const ret = wasm.hatchpatterndef_foreground(this.__wbg_ptr);
        return Color.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    get id() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.hatchpatterndef_id(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * A hatch pattern definition: the definition `id`, the cross-hatch
     * `style`, the `foreground` colour, and the optional `background`
     * colour.
     * @param {string} id
     * @param {string} style
     * @param {Color} foreground
     * @param {Color | null} [background]
     */
    constructor(id, style, foreground, background) {
        _assertClass(foreground, Color);
        let ptr0, len0, ptr1, len1, ptr2 = 0;
        try {
            ptr0 = passStringToWasm0(id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(style, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            if (!isLikeNone(background)) {
                _assertClass(background, Color);
                ptr2 = background.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr2) wasm.__wbg_color_free(ptr2, 1);
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.hatchpatterndef_new(ptr0, len0, ptr1, len1, foreground.__wbg_ptr, ptr2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        HatchPatternDefFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The cross-hatch family.
     * @returns {string}
     */
    get style() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.hatchpatterndef_style(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.hatchpatterndef_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) HatchPatternDef.prototype[Symbol.dispose] = HatchPatternDef.prototype.free;
exports.HatchPatternDef = HatchPatternDef;

/**
 * A placed embedded image: the raster payload plus its resolved placement.
 *
 * The Rust `ImageArrangement` is flattened into this class: `kind` is
 * `"calibrated"`, `"placed"`, `"body_bounds"` or `"device"`. The placement
 * fields are attributes of the matching kind; reading a field the kind
 * does not carry throws an error.
 */
class ImageDraw {
    static __wrap(ptr) {
        const obj = Object.create(ImageDraw.prototype);
        obj.__wbg_ptr = ptr;
        ImageDrawFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ImageDrawFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_imagedraw_free(ptr, 0);
    }
    /**
     * `ImageDraw.bodyBounds(raster, x, y, width, height)` — the
     * region-bounds family: integer `x`/`width`/`height` from the carried
     * region, and the float mapped `y`.
     * @param {Raster} raster
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     * @returns {ImageDraw}
     */
    static bodyBounds(raster, x, y, width, height) {
        _assertClass(raster, Raster);
        const ret = wasm.imagedraw_bodyBounds(raster.__wbg_ptr, x, y, width, height);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ImageDraw.__wrap(ret[0]);
    }
    /**
     * The source `bounds` of a `device` placement.
     * @returns {DeviceRect}
     */
    get bounds() {
        const ret = wasm.imagedraw_bounds(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return DeviceRect.__wrap(ret[0]);
    }
    /**
     * `ImageDraw.calibrated(raster, width, height, x, y)` — the calibrated
     * family: `width`, `height`, `x`, `y` in mapped output units.
     * @param {Raster} raster
     * @param {number} width
     * @param {number} height
     * @param {number} x
     * @param {number} y
     * @returns {ImageDraw}
     */
    static calibrated(raster, width, height, x, y) {
        _assertClass(raster, Raster);
        const ret = wasm.imagedraw_calibrated(raster.__wbg_ptr, width, height, x, y);
        return ImageDraw.__wrap(ret);
    }
    /**
     * A fresh copy of this image draw.
     * @returns {ImageDraw}
     */
    clone() {
        const ret = wasm.imagedraw_clone(this.__wbg_ptr);
        return ImageDraw.__wrap(ret);
    }
    /**
     * The `destination` point of a `device` placement.
     * @returns {DevicePoint}
     */
    get destination() {
        const ret = wasm.imagedraw_destination(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return DevicePoint.__wrap(ret[0]);
    }
    /**
     * `ImageDraw.device(raster, bounds, destination, extent)` — the
     * device-resolved family: the source rectangle, destination point, and
     * destination extent, all final device values.
     * @param {Raster} raster
     * @param {DeviceRect} bounds
     * @param {DevicePoint} destination
     * @param {DevicePoint} extent
     * @returns {ImageDraw}
     */
    static device(raster, bounds, destination, extent) {
        _assertClass(raster, Raster);
        _assertClass(bounds, DeviceRect);
        _assertClass(destination, DevicePoint);
        _assertClass(extent, DevicePoint);
        const ret = wasm.imagedraw_device(raster.__wbg_ptr, bounds.__wbg_ptr, destination.__wbg_ptr, extent.__wbg_ptr);
        return ImageDraw.__wrap(ret);
    }
    /**
     * Whether `other` is an `ImageDraw` with equal values.
     * @param {ImageDraw} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, ImageDraw);
        const ret = wasm.imagedraw_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The `extent` of a `device` placement.
     * @returns {DevicePoint}
     */
    get extent() {
        const ret = wasm.imagedraw_extent(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return DevicePoint.__wrap(ret[0]);
    }
    /**
     * `height` of `calibrated`, `placed` and `body_bounds`.
     * @returns {number}
     */
    get height() {
        const ret = wasm.imagedraw_height(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * The image placement family: `"calibrated"`, `"placed"`,
     * `"body_bounds"` or `"device"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.imagedraw_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `ImageDraw.placed(raster, x, y, width, height)` — the placed family:
     * `x`, `y`, `width`, `height` as authored floats.
     * @param {Raster} raster
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     * @returns {ImageDraw}
     */
    static placed(raster, x, y, width, height) {
        _assertClass(raster, Raster);
        const ret = wasm.imagedraw_placed(raster.__wbg_ptr, x, y, width, height);
        return ImageDraw.__wrap(ret);
    }
    /**
     * The raster payload and format.
     * @returns {Raster}
     */
    get raster() {
        const ret = wasm.imagedraw_raster(this.__wbg_ptr);
        return Raster.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.imagedraw_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `width` of `calibrated`, `placed` and `body_bounds`.
     * @returns {number}
     */
    get width() {
        const ret = wasm.imagedraw_width(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `x` of `calibrated`, `placed` and `body_bounds`.
     * @returns {number}
     */
    get x() {
        const ret = wasm.imagedraw_x(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `y` of `calibrated`, `placed` and `body_bounds`.
     * @returns {number}
     */
    get y() {
        const ret = wasm.imagedraw_y(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
}
if (Symbol.dispose) ImageDraw.prototype[Symbol.dispose] = ImageDraw.prototype.free;
exports.ImageDraw = ImageDraw;

/**
 * One display-list item.
 *
 * `kind` is `"group_open"`, `"group_close"`, `"state_push"`, `"state_pop"`,
 * `"define_clip"`, `"define_raster_pattern"`, `"define_hatch_pattern"`,
 * `"clip_rectangle"`, `"clip_reset"`, `"clip_from_path"` or `"draw"`. The
 * payload fields are attributes of the matching kind; reading a field the
 * kind does not carry throws an error.
 */
class Item {
    static __wrap(ptr) {
        const obj = Object.create(Item.prototype);
        obj.__wbg_ptr = ptr;
        ItemFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    static __unwrap(jsValue) {
        if (!(jsValue instanceof Item)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ItemFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_item_free(ptr, 0);
    }
    /**
     * `Item.clipFromPath()` — select the current drawing path as the canvas
     * clip.
     * @returns {Item}
     */
    static clipFromPath() {
        const ret = wasm.item_clipFromPath();
        return Item.__wrap(ret);
    }
    /**
     * `Item.clipRectangle(rect)` — intersect the canvas clip with a
     * device-space rectangle.
     * @param {DeviceRect} rect
     * @returns {Item}
     */
    static clipRectangle(rect) {
        _assertClass(rect, DeviceRect);
        const ret = wasm.item_clipRectangle(rect.__wbg_ptr);
        return Item.__wrap(ret);
    }
    /**
     * `Item.clipReset()` — reset the canvas clip to the default region.
     * @returns {Item}
     */
    static clipReset() {
        const ret = wasm.item_clipReset();
        return Item.__wrap(ret);
    }
    /**
     * The clip definition of a `define_clip` item.
     * @returns {ClipDef}
     */
    get clip() {
        const ret = wasm.item_clip(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ClipDef.__wrap(ret[0]);
    }
    /**
     * A fresh copy of this item.
     * @returns {Item}
     */
    clone() {
        const ret = wasm.item_clone(this.__wbg_ptr);
        return Item.__wrap(ret);
    }
    /**
     * `Item.defineClip(clip)` — define a clip: an id plus the clip shape.
     * @param {ClipDef} clip
     * @returns {Item}
     */
    static defineClip(clip) {
        _assertClass(clip, ClipDef);
        const ret = wasm.item_defineClip(clip.__wbg_ptr);
        return Item.__wrap(ret);
    }
    /**
     * `Item.defineHatchPattern(pattern)` — define a hatch pattern.
     * @param {HatchPatternDef} pattern
     * @returns {Item}
     */
    static defineHatchPattern(pattern) {
        _assertClass(pattern, HatchPatternDef);
        const ret = wasm.item_defineHatchPattern(pattern.__wbg_ptr);
        return Item.__wrap(ret);
    }
    /**
     * `Item.defineRasterPattern(pattern)` — define a raster pattern.
     * @param {RasterPatternDef} pattern
     * @returns {Item}
     */
    static defineRasterPattern(pattern) {
        _assertClass(pattern, RasterPatternDef);
        const ret = wasm.item_defineRasterPattern(pattern.__wbg_ptr);
        return Item.__wrap(ret);
    }
    /**
     * The drawn run of a `draw` item.
     * @returns {Draw}
     */
    get draw() {
        const ret = wasm.item_draw(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Draw.__wrap(ret[0]);
    }
    /**
     * Whether `other` is an `Item` with equal values.
     * @param {Item} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Item);
        const ret = wasm.item_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `Item.fromDraw(draw)` — a drawn run (the Rust `Item::Draw`).
     * @param {Draw} draw
     * @returns {Item}
     */
    static fromDraw(draw) {
        _assertClass(draw, Draw);
        const ret = wasm.item_fromDraw(draw.__wbg_ptr);
        return Item.__wrap(ret);
    }
    /**
     * `Item.groupClose()` — close the innermost open transform group.
     * @returns {Item}
     */
    static groupClose() {
        const ret = wasm.item_groupClose();
        return Item.__wrap(ret);
    }
    /**
     * `Item.groupOpen(transform)` — open a transform group; all content
     * until the matching `groupClose()` is transformed.
     * @param {Matrix} transform
     * @returns {Item}
     */
    static groupOpen(transform) {
        _assertClass(transform, Matrix);
        const ret = wasm.item_groupOpen(transform.__wbg_ptr);
        return Item.__wrap(ret);
    }
    /**
     * The hatch pattern definition of a `define_hatch_pattern` item.
     * @returns {HatchPatternDef}
     */
    get hatchPattern() {
        const ret = wasm.item_hatchPattern(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return HatchPatternDef.__wrap(ret[0]);
    }
    /**
     * The item kind.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.item_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The raster pattern definition of a `define_raster_pattern` item.
     * @returns {RasterPatternDef}
     */
    get rasterPattern() {
        const ret = wasm.item_rasterPattern(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return RasterPatternDef.__wrap(ret[0]);
    }
    /**
     * The device rectangle of a `clip_rectangle` item.
     * @returns {DeviceRect}
     */
    get rect() {
        const ret = wasm.item_rect(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return DeviceRect.__wrap(ret[0]);
    }
    /**
     * `Item.statePop()` — pop the innermost pushed canvas state.
     * @returns {Item}
     */
    static statePop() {
        const ret = wasm.item_statePop();
        return Item.__wrap(ret);
    }
    /**
     * `Item.statePush()` — push the canvas state (no transform change).
     * @returns {Item}
     */
    static statePush() {
        const ret = wasm.item_statePush();
        return Item.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.item_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The `transform` of a `group_open` item.
     * @returns {Matrix}
     */
    get transform() {
        const ret = wasm.item_transform(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Matrix.__wrap(ret[0]);
    }
}
if (Symbol.dispose) Item.prototype[Symbol.dispose] = Item.prototype.free;
exports.Item = Item;

/**
 * One recorded loss: a stable machine-readable code and a human-readable
 * detail.
 */
class LossEntry {
    static __wrap(ptr) {
        const obj = Object.create(LossEntry.prototype);
        obj.__wbg_ptr = ptr;
        LossEntryFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    static __unwrap(jsValue) {
        if (!(jsValue instanceof LossEntry)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LossEntryFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_lossentry_free(ptr, 0);
    }
    /**
     * A fresh copy of this entry.
     * @returns {LossEntry}
     */
    clone() {
        const ret = wasm.lossentry_clone(this.__wbg_ptr);
        return LossEntry.__wrap(ret);
    }
    /**
     * The stable machine-readable loss code (for example
     * `"unsupported-element"`).
     * @returns {string}
     */
    get code() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.lossentry_code(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The human-readable detail.
     * @returns {string}
     */
    get detail() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.lossentry_detail(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Whether `other` is a `LossEntry` with equal code and detail.
     * @param {LossEntry} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, LossEntry);
        const ret = wasm.lossentry_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * A recorded loss: its stable `code` and human-readable `detail`.
     * @param {string} code
     * @param {string} detail
     */
    constructor(code, detail) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(code, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(detail, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.lossentry_new(ptr0, len0, ptr1, len1);
        this.__wbg_ptr = ret;
        LossEntryFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * `"<code>: <detail>"`.
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.lossentry_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) LossEntry.prototype[Symbol.dispose] = LossEntry.prototype.free;
exports.LossEntry = LossEntry;

/**
 * The report a projection carries: empty when faithful, one entry per loss
 * when loud. It doubles as the projection error: a projection that cannot
 * run answers with a report whose entry explains the failure.
 *
 * Mutable: `push()` records one loss and `merge()` appends another
 * report's losses (the Rust `LossReport::push` / `LossReport::merge`).
 */
class LossReport {
    static __wrap(ptr) {
        const obj = Object.create(LossReport.prototype);
        obj.__wbg_ptr = ptr;
        LossReportFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LossReportFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_lossreport_free(ptr, 0);
    }
    /**
     * A fresh copy of this report.
     * @returns {LossReport}
     */
    clone() {
        const ret = wasm.lossreport_clone(this.__wbg_ptr);
        return LossReport.__wrap(ret);
    }
    /**
     * The recorded losses in order (fresh copies on every access).
     * @returns {LossEntry[]}
     */
    get entries() {
        const ret = wasm.lossreport_entries(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * Whether `other` is a `LossReport` with equal entries.
     * @param {LossReport} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, LossReport);
        const ret = wasm.lossreport_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `LossReport.faithful()` — the report that lost nothing.
     * @returns {LossReport}
     */
    static faithful() {
        const ret = wasm.lossreport_faithful();
        return LossReport.__wrap(ret);
    }
    /**
     * Whether the projection lost nothing.
     * @returns {boolean}
     */
    get isFaithful() {
        const ret = wasm.lossreport_isFaithful(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The number of recorded losses.
     * @returns {number}
     */
    len() {
        const ret = wasm.lossreport_len(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * `LossReport.loss(code, detail)` — a one-entry report.
     * @param {string} code
     * @param {string} detail
     * @returns {LossReport}
     */
    static loss(code, detail) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(code, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(detail, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.lossreport_loss(ptr0, len0, ptr1, len1);
        return LossReport.__wrap(ret);
    }
    /**
     * Append another report's losses to this one.
     * @param {LossReport} other
     */
    merge(other) {
        _assertClass(other, LossReport);
        wasm.lossreport_merge(this.__wbg_ptr, other.__wbg_ptr);
    }
    /**
     * A report holding the given entries in order; with no entries the
     * report is faithful (the Rust `LossReport::default`).
     * @param {LossEntry[]} entries
     */
    constructor(entries) {
        const ptr0 = passArrayJsValueToWasm0(entries, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.lossreport_new(ptr0, len0);
        this.__wbg_ptr = ret;
        LossReportFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Record one loss.
     * @param {string} code
     * @param {string} detail
     */
    push(code, detail) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(code, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(detail, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.lossreport_push(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * `"faithful projection"` or `"<code>: <detail>; ..."`.
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.lossreport_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) LossReport.prototype[Symbol.dispose] = LossReport.prototype.free;
exports.LossReport = LossReport;

/**
 * A 2D affine matrix in output space: `[m11 m12; m21 m22]` plus the
 * translation `(dx, dy)`.
 */
class Matrix {
    static __wrap(ptr) {
        const obj = Object.create(Matrix.prototype);
        obj.__wbg_ptr = ptr;
        MatrixFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        MatrixFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_matrix_free(ptr, 0);
    }
    /**
     * A fresh copy of this matrix.
     * @returns {Matrix}
     */
    clone() {
        const ret = wasm.matrix_clone(this.__wbg_ptr);
        return Matrix.__wrap(ret);
    }
    /**
     * The `dx` translation component.
     * @returns {number}
     */
    get dx() {
        const ret = wasm.matrix_dx(this.__wbg_ptr);
        return ret;
    }
    /**
     * The `dy` translation component.
     * @returns {number}
     */
    get dy() {
        const ret = wasm.matrix_dy(this.__wbg_ptr);
        return ret;
    }
    /**
     * Whether `other` is a `Matrix` with equal components.
     * @param {Matrix} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Matrix);
        const ret = wasm.matrix_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The identity matrix.
     * @returns {Matrix}
     */
    static identity() {
        const ret = wasm.matrix_identity();
        return Matrix.__wrap(ret);
    }
    /**
     * The `m11` scale component.
     * @returns {number}
     */
    get m11() {
        const ret = wasm.matrix_m11(this.__wbg_ptr);
        return ret;
    }
    /**
     * The `m12` shear component.
     * @returns {number}
     */
    get m12() {
        const ret = wasm.matrix_m12(this.__wbg_ptr);
        return ret;
    }
    /**
     * The `m21` shear component.
     * @returns {number}
     */
    get m21() {
        const ret = wasm.matrix_m21(this.__wbg_ptr);
        return ret;
    }
    /**
     * The `m22` scale component.
     * @returns {number}
     */
    get m22() {
        const ret = wasm.matrix_m22(this.__wbg_ptr);
        return ret;
    }
    /**
     * Build a matrix from its six components.
     * @param {number} m11
     * @param {number} m12
     * @param {number} m21
     * @param {number} m22
     * @param {number} dx
     * @param {number} dy
     */
    constructor(m11, m12, m21, m22, dx, dy) {
        const ret = wasm.matrix_new(m11, m12, m21, m22, dx, dy);
        this.__wbg_ptr = ret;
        MatrixFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.matrix_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) Matrix.prototype[Symbol.dispose] = Matrix.prototype.free;
exports.Matrix = Matrix;

/**
 * Path geometry plus its authoring arrangement and, when resolved, the
 * drawing program the geometry expresses.
 */
class PathDraw {
    static __wrap(ptr) {
        const obj = Object.create(PathDraw.prototype);
        obj.__wbg_ptr = ptr;
        PathDrawFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PathDrawFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_pathdraw_free(ptr, 0);
    }
    /**
     * A fresh copy of this path draw.
     * @returns {PathDraw}
     */
    clone() {
        const ret = wasm.pathdraw_clone(this.__wbg_ptr);
        return PathDraw.__wrap(ret);
    }
    /**
     * Whether `other` is a `PathDraw` with equal values.
     * @param {PathDraw} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, PathDraw);
        const ret = wasm.pathdraw_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {PathGeometry}
     */
    get geometry() {
        const ret = wasm.pathdraw_geometry(this.__wbg_ptr);
        return PathGeometry.__wrap(ret);
    }
    /**
     * A drawn path: its `geometry` and the optional drawing `program`.
     * @param {PathGeometry} geometry
     * @param {PathProgram | null} [program]
     */
    constructor(geometry, program) {
        _assertClass(geometry, PathGeometry);
        let ptr0 = 0;
        if (!isLikeNone(program)) {
            _assertClass(program, PathProgram);
            ptr0 = program.__destroy_into_raw();
        }
        const ret = wasm.pathdraw_new(geometry.__wbg_ptr, ptr0);
        this.__wbg_ptr = ret;
        PathDrawFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {PathProgram | undefined}
     */
    get program() {
        const ret = wasm.pathdraw_program(this.__wbg_ptr);
        return ret === 0 ? undefined : PathProgram.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.pathdraw_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) PathDraw.prototype[Symbol.dispose] = PathDraw.prototype.free;
exports.PathDraw = PathDraw;

/**
 * Authored path geometry: an ordered segment list plus the pair-join style
 * of its authoring family.
 *
 * Mutable: `push(segment)` appends one segment (the Rust
 * `PathGeometry::push`).
 */
class PathGeometry {
    static __wrap(ptr) {
        const obj = Object.create(PathGeometry.prototype);
        obj.__wbg_ptr = ptr;
        PathGeometryFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PathGeometryFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_pathgeometry_free(ptr, 0);
    }
    /**
     * A fresh copy of this geometry.
     * @returns {PathGeometry}
     */
    clone() {
        const ret = wasm.pathgeometry_clone(this.__wbg_ptr);
        return PathGeometry.__wrap(ret);
    }
    /**
     * Whether `other` is a `PathGeometry` with equal segments and join.
     * @param {PathGeometry} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, PathGeometry);
        const ret = wasm.pathgeometry_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The pair-join style: `"tuple"` (`x,y`) or `"sequence"` (`x y`).
     * @returns {string}
     */
    get join() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.pathgeometry_join(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Authored path geometry from its pair-join style (`"tuple"` or
     * `"sequence"`) and the ordered segments.
     * @param {string} join
     * @param {Segment[]} segments
     */
    constructor(join, segments) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(join, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayJsValueToWasm0(segments, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__externref_drop_slice(ptr1, len1); wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.pathgeometry_new(ptr0, len0, ptr1, len1);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        PathGeometryFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Append one segment.
     * @param {Segment} segment
     */
    push(segment) {
        _assertClass(segment, Segment);
        wasm.pathgeometry_push(this.__wbg_ptr, segment.__wbg_ptr);
    }
    /**
     * The ordered segments (fresh copies on every access).
     * @returns {Segment[]}
     */
    get segments() {
        const ret = wasm.pathgeometry_segments(this.__wbg_ptr);
        var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v1;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.pathgeometry_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) PathGeometry.prototype[Symbol.dispose] = PathGeometry.prototype.free;
exports.PathGeometry = PathGeometry;

/**
 * The paint attached to a drawn shape: fill, stroke, and an optional clip
 * reference (a `DefineClip` id), plus the stroke-from-fill quirk flag and
 * the run's overall opacity.
 */
class PathPaint {
    static __wrap(ptr) {
        const obj = Object.create(PathPaint.prototype);
        obj.__wbg_ptr = ptr;
        PathPaintFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PathPaintFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_pathpaint_free(ptr, 0);
    }
    /**
     * The clip definition id the paint references, if any.
     * @returns {number | undefined}
     */
    get clip() {
        const ret = wasm.pathpaint_clip(this.__wbg_ptr);
        return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
    }
    /**
     * A fresh copy of this paint.
     * @returns {PathPaint}
     */
    clone() {
        const ret = wasm.pathpaint_clone(this.__wbg_ptr);
        return PathPaint.__wrap(ret);
    }
    /**
     * Whether `other` is a `PathPaint` with equal values.
     * @param {PathPaint} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, PathPaint);
        const ret = wasm.pathpaint_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The fill, if any.
     * @returns {Fill | undefined}
     */
    get fill() {
        const ret = wasm.pathpaint_fill(this.__wbg_ptr);
        return ret === 0 ? undefined : Fill.__wrap(ret);
    }
    /**
     * Paint from its parts: fill, stroke, clip definition id, the
     * stroke-from-fill flag, and the overall opacity.
     * @param {Fill | null | undefined} fill
     * @param {Stroke | null | undefined} stroke
     * @param {number | null | undefined} clip
     * @param {boolean} stroke_from_fill
     * @param {number} opacity
     */
    constructor(fill, stroke, clip, stroke_from_fill, opacity) {
        const val3 = +(isLikeNone(clip) ? Number.MAX_SAFE_INTEGER : (clip) >>> 0);
        const val4 = +stroke_from_fill;
        const val5 = +opacity;
        let ptr0 = 0, ptr1 = 0;
        try {
            if (!isLikeNone(fill)) {
                _assertClass(fill, Fill);
                ptr0 = fill.__destroy_into_raw();
            }
            if (!isLikeNone(stroke)) {
                _assertClass(stroke, Stroke);
                ptr1 = stroke.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr1) wasm.__wbg_stroke_free(ptr1, 1);
            if (ptr0) wasm.__wbg_fill_free(ptr0, 1);
            throw e;
        }
        const ret = wasm.pathpaint_new(ptr0, ptr1, val3, val4, val5);
        this.__wbg_ptr = ret;
        PathPaintFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The run's overall opacity (`0.0..=1.0`, `1.0` fully opaque).
     * @returns {number}
     */
    get opacity() {
        const ret = wasm.pathpaint_opacity(this.__wbg_ptr);
        return ret;
    }
    /**
     * Whether the stroke fell back to the fill colour at the one-pixel
     * width.
     * @returns {boolean}
     */
    get strokeFromFill() {
        const ret = wasm.pathpaint_strokeFromFill(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The stroke, if any.
     * @returns {Stroke | undefined}
     */
    get stroke() {
        const ret = wasm.pathpaint_stroke(this.__wbg_ptr);
        return ret === 0 ? undefined : Stroke.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.pathpaint_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) PathPaint.prototype[Symbol.dispose] = PathPaint.prototype.free;
exports.PathPaint = PathPaint;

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
class PathProgram {
    static __wrap(ptr) {
        const obj = Object.create(PathProgram.prototype);
        obj.__wbg_ptr = ptr;
        PathProgramFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PathProgramFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_pathprogram_free(ptr, 0);
    }
    /**
     * The `arcForm` of a `circular` program.
     * @returns {ArcForm}
     */
    get arcForm() {
        const ret = wasm.pathprogram_arcForm(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ArcForm.__wrap(ret[0]);
    }
    /**
     * `PathProgram.blit(extent)` — a solid rectangle painted directly.
     * @param {DevicePoint} extent
     * @returns {PathProgram}
     */
    static blit(extent) {
        _assertClass(extent, DevicePoint);
        const ret = wasm.pathprogram_blit(extent.__wbg_ptr);
        return PathProgram.__wrap(ret);
    }
    /**
     * `PathProgram.circular(arcForm)` — a native circular arc form, fully
     * resolved in device units.
     * @param {ArcForm} arc_form
     * @returns {PathProgram}
     */
    static circular(arc_form) {
        _assertClass(arc_form, ArcForm);
        const ret = wasm.pathprogram_circular(arc_form.__wbg_ptr);
        return PathProgram.__wrap(ret);
    }
    /**
     * A fresh copy of this program.
     * @returns {PathProgram}
     */
    clone() {
        const ret = wasm.pathprogram_clone(this.__wbg_ptr);
        return PathProgram.__wrap(ret);
    }
    /**
     * Whether a `figure` program carries its contours as one multi-contour
     * region inside the figure.
     * @returns {boolean}
     */
    get closedRegions() {
        const ret = wasm.pathprogram_closedRegions(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * The `closed` flag of a `multi_contour` program.
     * @returns {boolean}
     */
    get closed() {
        const ret = wasm.pathprogram_closed(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * `PathProgram.curveFromCurrent()` — a cubic run continued from the
     * carried current position.
     * @returns {PathProgram}
     */
    static curveFromCurrent() {
        const ret = wasm.pathprogram_curveFromCurrent();
        return PathProgram.__wrap(ret);
    }
    /**
     * `PathProgram.curvesPerContour()` — cubic contours, each drawn after
     * an explicit current-position move.
     * @returns {PathProgram}
     */
    static curvesPerContour() {
        const ret = wasm.pathprogram_curvesPerContour();
        return PathProgram.__wrap(ret);
    }
    /**
     * Whether `other` is a `PathProgram` with equal values.
     * @param {PathProgram} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, PathProgram);
        const ret = wasm.pathprogram_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The blit `extent` of a `blit` program.
     * @returns {DevicePoint}
     */
    get extent() {
        const ret = wasm.pathprogram_extent(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return DevicePoint.__wrap(ret[0]);
    }
    /**
     * `PathProgram.figure(paint, pending, closedRegions)` — a deferred
     * figure set painted by a closing action.
     * @param {string} paint
     * @param {boolean} pending
     * @param {boolean} closed_regions
     * @returns {PathProgram}
     */
    static figure(paint, pending, closed_regions) {
        const val2 = +pending;
        const val3 = +closed_regions;
        const ptr0 = passStringToWasm0(paint, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.pathprogram_figure(ptr0, len0, val2, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return PathProgram.__wrap(ret[0]);
    }
    /**
     * The program kind.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.pathprogram_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `PathProgram.lineFromCurrent()` — a line run continued from the
     * carried current position.
     * @returns {PathProgram}
     */
    static lineFromCurrent() {
        const ret = wasm.pathprogram_lineFromCurrent();
        return PathProgram.__wrap(ret);
    }
    /**
     * `PathProgram.multiContour(closed)` — a multi-contour region run.
     * @param {boolean} closed
     * @returns {PathProgram}
     */
    static multiContour(closed) {
        const ret = wasm.pathprogram_multiContour(closed);
        return PathProgram.__wrap(ret);
    }
    /**
     * The closing painting action of a `figure` program: `"fill"`,
     * `"stroke"` or `"stroke_fill"`.
     * @returns {string}
     */
    get paint() {
        let deferred2_0;
        let deferred2_1;
        try {
            const ret = wasm.pathprogram_paint(this.__wbg_ptr);
            var ptr1 = ret[0];
            var len1 = ret[1];
            if (ret[3]) {
                ptr1 = 0; len1 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred2_0 = ptr1;
            deferred2_1 = len1;
            return getStringFromWasm0(ptr1, len1);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * Whether a `figure` program leaves its figure unpainted.
     * @returns {boolean}
     */
    get pending() {
        const ret = wasm.pathprogram_pending(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * `PathProgram.polyBezier(prefix)` — cubic contours in one poly-cubic
     * record, after an optional current-position move.
     * @param {DevicePoint | null} [prefix]
     * @returns {PathProgram}
     */
    static polyBezier(prefix) {
        let ptr0 = 0;
        if (!isLikeNone(prefix)) {
            _assertClass(prefix, DevicePoint);
            ptr0 = prefix.__destroy_into_raw();
        }
        const ret = wasm.pathprogram_polyBezier(ptr0);
        return PathProgram.__wrap(ret);
    }
    /**
     * `PathProgram.polygon()` — one closed contour region.
     * @returns {PathProgram}
     */
    static polygon() {
        const ret = wasm.pathprogram_polygon();
        return PathProgram.__wrap(ret);
    }
    /**
     * `PathProgram.polyline()` — one open contour run.
     * @returns {PathProgram}
     */
    static polyline() {
        const ret = wasm.pathprogram_polyline();
        return PathProgram.__wrap(ret);
    }
    /**
     * The optional current-position `prefix` of a `poly_bezier` program.
     * @returns {DevicePoint | undefined}
     */
    get prefix() {
        const ret = wasm.pathprogram_prefix(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] === 0 ? undefined : DevicePoint.__wrap(ret[0]);
    }
    /**
     * `PathProgram.segments()` — absolute segments, each from its own move.
     * @returns {PathProgram}
     */
    static segments() {
        const ret = wasm.pathprogram_segments();
        return PathProgram.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.pathprogram_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) PathProgram.prototype[Symbol.dispose] = PathProgram.prototype.free;
exports.PathProgram = PathProgram;

/**
 * The preamble anchor: a translate applied to all content.
 */
class Preamble {
    static __wrap(ptr) {
        const obj = Object.create(Preamble.prototype);
        obj.__wbg_ptr = ptr;
        PreambleFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        PreambleFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_preamble_free(ptr, 0);
    }
    /**
     * A fresh copy of this preamble.
     * @returns {Preamble}
     */
    clone() {
        const ret = wasm.preamble_clone(this.__wbg_ptr);
        return Preamble.__wrap(ret);
    }
    /**
     * Whether `other` is a `Preamble` with equal values.
     * @param {Preamble} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Preamble);
        const ret = wasm.preamble_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The preamble anchor: the translate `(tx, ty)` applied to all content.
     * @param {number} tx
     * @param {number} ty
     */
    constructor(tx, ty) {
        const ret = wasm.preamble_new(tx, ty);
        this.__wbg_ptr = ret;
        PreambleFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.preamble_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The x translation applied to all content.
     * @returns {number}
     */
    get tx() {
        const ret = wasm.preamble_tx(this.__wbg_ptr);
        return ret;
    }
    /**
     * The y translation applied to all content.
     * @returns {number}
     */
    get ty() {
        const ret = wasm.preamble_ty(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) Preamble.prototype[Symbol.dispose] = Preamble.prototype.free;
exports.Preamble = Preamble;

/**
 * A drawn run's carried provenance payload.
 *
 * `kind` is `"rect_text"`, `"stroke_color"` or `"jpeg"`. `rect` belongs to
 * `"rect_text"` and `color` to `"stroke_color"`; reading a field the kind
 * does not carry throws an error.
 */
class Provenance {
    static __wrap(ptr) {
        const obj = Object.create(Provenance.prototype);
        obj.__wbg_ptr = ptr;
        ProvenanceFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ProvenanceFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_provenance_free(ptr, 0);
    }
    /**
     * A fresh copy of this provenance payload.
     * @returns {Provenance}
     */
    clone() {
        const ret = wasm.provenance_clone(this.__wbg_ptr);
        return Provenance.__wrap(ret);
    }
    /**
     * The `color` of a `stroke_color` provenance.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.provenance_color(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Color.__wrap(ret[0]);
    }
    /**
     * Whether `other` is a `Provenance` with equal values.
     * @param {Provenance} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Provenance);
        const ret = wasm.provenance_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `Provenance.jpeg()` — a JPEG media payload.
     * @returns {Provenance}
     */
    static jpeg() {
        const ret = wasm.provenance_jpeg();
        return Provenance.__wrap(ret);
    }
    /**
     * `"rect_text"`, `"stroke_color"` or `"jpeg"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.provenance_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `Provenance.rectText(rect)` — a rectangle's textual attribute values
     * plus its reference hex fill.
     * @param {BareRect} rect
     * @returns {Provenance}
     */
    static rectText(rect) {
        _assertClass(rect, BareRect);
        const ret = wasm.provenance_rectText(rect.__wbg_ptr);
        return Provenance.__wrap(ret);
    }
    /**
     * The `rect` of a `rect_text` provenance.
     * @returns {BareRect}
     */
    get rect() {
        const ret = wasm.provenance_rect(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return BareRect.__wrap(ret[0]);
    }
    /**
     * `Provenance.strokeColor(color)` — a stroke's resolved colour.
     * @param {Color} color
     * @returns {Provenance}
     */
    static strokeColor(color) {
        _assertClass(color, Color);
        const ret = wasm.provenance_strokeColor(color.__wbg_ptr);
        return Provenance.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.provenance_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) Provenance.prototype[Symbol.dispose] = Provenance.prototype.free;
exports.Provenance = Provenance;

/**
 * An embedded raster payload: opaque bytes plus their format.
 *
 * `format` is `"png"` or `"jpeg"`; `zeroPadded` is carried only by JPEG
 * (whether the payload was zero-padded to a triple boundary, a
 * reference-emission quirk). Reading `zeroPadded` on a PNG raster throws an
 * error.
 */
class Raster {
    static __wrap(ptr) {
        const obj = Object.create(Raster.prototype);
        obj.__wbg_ptr = ptr;
        RasterFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        RasterFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_raster_free(ptr, 0);
    }
    /**
     * A fresh copy of this raster payload.
     * @returns {Raster}
     */
    clone() {
        const ret = wasm.raster_clone(this.__wbg_ptr);
        return Raster.__wrap(ret);
    }
    /**
     * Whether `other` is a `Raster` with equal format and payload.
     * @param {Raster} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Raster);
        const ret = wasm.raster_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The payload format: `"png"` or `"jpeg"`.
     * @returns {string}
     */
    get format() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.raster_format(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `Raster.jpeg(payload, zeroPadded)` — a JPEG raster payload.
     * @param {Uint8Array | number[]} payload
     * @param {boolean} zero_padded
     * @returns {Raster}
     */
    static jpeg(payload, zero_padded) {
        const val2 = +zero_padded;
        const ptr0 = passArray8ToWasm0(payload, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.raster_jpeg(ptr0, len0, val2);
        return Raster.__wrap(ret);
    }
    /**
     * A raster payload: its `format` (`"png"` or `"jpeg"`), the `payload`
     * bytes, and the JPEG `zeroPadded` flag.
     * @param {string} format
     * @param {Uint8Array | number[]} payload
     * @param {boolean} zero_padded
     */
    constructor(format, payload, zero_padded) {
        const val3 = +zero_padded;
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(format, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArray8ToWasm0(payload, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.raster_new(ptr0, len0, ptr1, len1, val3);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        RasterFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The payload bytes.
     * @returns {Uint8Array}
     */
    get payload() {
        const ret = wasm.raster_payload(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * `Raster.png(payload)` — a PNG raster payload.
     * @param {Uint8Array | number[]} payload
     * @returns {Raster}
     */
    static png(payload) {
        const ptr0 = passArray8ToWasm0(payload, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.raster_png(ptr0, len0);
        return Raster.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.raster_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Whether a JPEG payload was zero-padded to a triple boundary.
     * @returns {boolean}
     */
    get zeroPadded() {
        const ret = wasm.raster_zeroPadded(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
}
if (Symbol.dispose) Raster.prototype[Symbol.dispose] = Raster.prototype.free;
exports.Raster = Raster;

/**
 * A raster pattern definition: an embedded image plus the pattern wrapper
 * that fills reference it. Width/height are the image's pixel dimensions.
 */
class RasterPatternDef {
    static __wrap(ptr) {
        const obj = Object.create(RasterPatternDef.prototype);
        obj.__wbg_ptr = ptr;
        RasterPatternDefFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        RasterPatternDefFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_rasterpatterndef_free(ptr, 0);
    }
    /**
     * A fresh copy of this definition.
     * @returns {RasterPatternDef}
     */
    clone() {
        const ret = wasm.rasterpatterndef_clone(this.__wbg_ptr);
        return RasterPatternDef.__wrap(ret);
    }
    /**
     * Whether `other` is a `RasterPatternDef` with equal values.
     * @param {RasterPatternDef} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, RasterPatternDef);
        const ret = wasm.rasterpatterndef_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {number}
     */
    get height() {
        const ret = wasm.rasterpatterndef_height(this.__wbg_ptr);
        return ret;
    }
    /**
     * @returns {number}
     */
    get id() {
        const ret = wasm.rasterpatterndef_id(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * A raster pattern definition: the definition `id`, the embedded
     * `raster` payload, and the image's pixel `width` and `height`.
     * @param {number} id
     * @param {Raster} raster
     * @param {number} width
     * @param {number} height
     */
    constructor(id, raster, width, height) {
        _assertClass(raster, Raster);
        const ret = wasm.rasterpatterndef_new(id, raster.__wbg_ptr, width, height);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        RasterPatternDefFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {Raster}
     */
    get raster() {
        const ret = wasm.rasterpatterndef_raster(this.__wbg_ptr);
        return Raster.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.rasterpatterndef_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * @returns {number}
     */
    get width() {
        const ret = wasm.rasterpatterndef_width(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) RasterPatternDef.prototype[Symbol.dispose] = RasterPatternDef.prototype.free;
exports.RasterPatternDef = RasterPatternDef;

/**
 * One path segment in output space.
 *
 * `kind` is `"move_to"`, `"line_to"`, `"cubic_to"`, `"arc_to"` or
 * `"close"`. The coordinate fields are attributes of the matching kind;
 * reading a field the kind does not carry throws an error.
 */
class Segment {
    static __wrap(ptr) {
        const obj = Object.create(Segment.prototype);
        obj.__wbg_ptr = ptr;
        SegmentFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    static __unwrap(jsValue) {
        if (!(jsValue instanceof Segment)) {
            return 0;
        }
        return jsValue.__destroy_into_raw();
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        SegmentFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_segment_free(ptr, 0);
    }
    /**
     * `Segment.arcTo(rx, ry, rotation, large, sweep, x, y)` — append an
     * elliptical arc to `(x, y)`.
     * @param {number} rx
     * @param {number} ry
     * @param {number} rotation
     * @param {boolean} large
     * @param {boolean} sweep
     * @param {number} x
     * @param {number} y
     * @returns {Segment}
     */
    static arcTo(rx, ry, rotation, large, sweep, x, y) {
        const ret = wasm.segment_arcTo(rx, ry, rotation, large, sweep, x, y);
        return Segment.__wrap(ret);
    }
    /**
     * A fresh copy of this segment.
     * @returns {Segment}
     */
    clone() {
        const ret = wasm.segment_clone(this.__wbg_ptr);
        return Segment.__wrap(ret);
    }
    /**
     * `Segment.close()` — close the current subpath.
     * @returns {Segment}
     */
    static close() {
        const ret = wasm.segment_close();
        return Segment.__wrap(ret);
    }
    /**
     * `Segment.cubicTo(x1, y1, x2, y2, x, y)` — append a cubic Bézier curve.
     * @param {number} x1
     * @param {number} y1
     * @param {number} x2
     * @param {number} y2
     * @param {number} x
     * @param {number} y
     * @returns {Segment}
     */
    static cubicTo(x1, y1, x2, y2, x, y) {
        const ret = wasm.segment_cubicTo(x1, y1, x2, y2, x, y);
        return Segment.__wrap(ret);
    }
    /**
     * Whether `other` is a `Segment` of the same kind with equal values.
     * @param {Segment} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Segment);
        const ret = wasm.segment_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The segment kind.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.segment_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The `large` extent-choice flag of `arc_to`.
     * @returns {boolean}
     */
    get large() {
        const ret = wasm.segment_large(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * `Segment.lineTo(x, y)` — append a straight line to `(x, y)`.
     * @param {number} x
     * @param {number} y
     * @returns {Segment}
     */
    static lineTo(x, y) {
        const ret = wasm.segment_lineTo(x, y);
        return Segment.__wrap(ret);
    }
    /**
     * `Segment.moveTo(x, y)` — start a new subpath at `(x, y)`.
     * @param {number} x
     * @param {number} y
     * @returns {Segment}
     */
    static moveTo(x, y) {
        const ret = wasm.segment_moveTo(x, y);
        return Segment.__wrap(ret);
    }
    /**
     * The axis `rotation` of `arc_to`.
     * @returns {number}
     */
    get rotation() {
        const ret = wasm.segment_rotation(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * The `rx` extent of `arc_to`.
     * @returns {number}
     */
    get rx() {
        const ret = wasm.segment_rx(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * The `ry` extent of `arc_to`.
     * @returns {number}
     */
    get ry() {
        const ret = wasm.segment_ry(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * The `sweep` extent-choice flag of `arc_to`.
     * @returns {boolean}
     */
    get sweep() {
        const ret = wasm.segment_sweep(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] !== 0;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.segment_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * First control point `x1` of `cubic_to`.
     * @returns {number}
     */
    get x1() {
        const ret = wasm.segment_x1(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * Second control point `x2` of `cubic_to`.
     * @returns {number}
     */
    get x2() {
        const ret = wasm.segment_x2(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * The end-point `x` of `move_to`, `line_to`, `cubic_to` and `arc_to`.
     * @returns {number}
     */
    get x() {
        const ret = wasm.segment_x(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * First control point `y1` of `cubic_to`.
     * @returns {number}
     */
    get y1() {
        const ret = wasm.segment_y1(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * Second control point `y2` of `cubic_to`.
     * @returns {number}
     */
    get y2() {
        const ret = wasm.segment_y2(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * The end-point `y` of `move_to`, `line_to`, `cubic_to` and `arc_to`.
     * @returns {number}
     */
    get y() {
        const ret = wasm.segment_y(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
}
if (Symbol.dispose) Segment.prototype[Symbol.dispose] = Segment.prototype.free;
exports.Segment = Segment;

/**
 * The geometry of a drawn shape in output space.
 *
 * The Rust `ShapeKind` is flattened into this class: `kind` is `"rect"`,
 * `"rounded_rect"` or `"ellipse"`; the geometry fields are attributes of
 * the matching kind and reading a field the kind does not carry throws an
 * error.
 */
class ShapeDraw {
    static __wrap(ptr) {
        const obj = Object.create(ShapeDraw.prototype);
        obj.__wbg_ptr = ptr;
        ShapeDrawFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ShapeDrawFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_shapedraw_free(ptr, 0);
    }
    /**
     * A fresh copy of this shape.
     * @returns {ShapeDraw}
     */
    clone() {
        const ret = wasm.shapedraw_clone(this.__wbg_ptr);
        return ShapeDraw.__wrap(ret);
    }
    /**
     * `cx` of `ellipse`.
     * @returns {number}
     */
    get cx() {
        const ret = wasm.shapedraw_cx(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `cy` of `ellipse`.
     * @returns {number}
     */
    get cy() {
        const ret = wasm.shapedraw_cy(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `ShapeDraw.ellipse(cx, cy, rx, ry)` — an ellipse centred on `(cx, cy)`
     * with extents `rx` and `ry`.
     * @param {number} cx
     * @param {number} cy
     * @param {number} rx
     * @param {number} ry
     * @returns {ShapeDraw}
     */
    static ellipse(cx, cy, rx, ry) {
        const ret = wasm.shapedraw_ellipse(cx, cy, rx, ry);
        return ShapeDraw.__wrap(ret);
    }
    /**
     * Whether `other` is a `ShapeDraw` with equal values.
     * @param {ShapeDraw} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, ShapeDraw);
        const ret = wasm.shapedraw_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `height` of `rect` and `rounded_rect`.
     * @returns {number}
     */
    get height() {
        const ret = wasm.shapedraw_height(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * The shape kind: `"rect"`, `"rounded_rect"` or `"ellipse"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.shapedraw_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `ShapeDraw.rect(x, y, width, height)` — a rectangle.
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     * @returns {ShapeDraw}
     */
    static rect(x, y, width, height) {
        const ret = wasm.shapedraw_rect(x, y, width, height);
        return ShapeDraw.__wrap(ret);
    }
    /**
     * `ShapeDraw.roundedRect(x, y, width, height, rx, ry)` — a rounded
     * rectangle with corner radii `rx` and `ry`.
     * @param {number} x
     * @param {number} y
     * @param {number} width
     * @param {number} height
     * @param {number} rx
     * @param {number} ry
     * @returns {ShapeDraw}
     */
    static roundedRect(x, y, width, height, rx, ry) {
        const ret = wasm.shapedraw_roundedRect(x, y, width, height, rx, ry);
        return ShapeDraw.__wrap(ret);
    }
    /**
     * `rx` of `rounded_rect` and `ellipse`.
     * @returns {number}
     */
    get rx() {
        const ret = wasm.shapedraw_rx(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `ry` of `rounded_rect` and `ellipse`.
     * @returns {number}
     */
    get ry() {
        const ret = wasm.shapedraw_ry(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.shapedraw_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `width` of `rect` and `rounded_rect`.
     * @returns {number}
     */
    get width() {
        const ret = wasm.shapedraw_width(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `x` of `rect` and `rounded_rect`.
     * @returns {number}
     */
    get x() {
        const ret = wasm.shapedraw_x(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `y` of `rect` and `rounded_rect`.
     * @returns {number}
     */
    get y() {
        const ret = wasm.shapedraw_y(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
}
if (Symbol.dispose) ShapeDraw.prototype[Symbol.dispose] = ShapeDraw.prototype.free;
exports.ShapeDraw = ShapeDraw;

/**
 * A stroke, resolved by the producing transformer.
 *
 * `kind` is `"solid"`, `"none_with_zero_width"` or `"from_fill"`. The
 * `solid` variant carries `color`, `width`, `dash`, `cap`, `join`,
 * `miterLimit` and `opacity`; `from_fill` carries `color`. Other kinds
 * throw an error for a field they do not carry.
 */
class Stroke {
    static __wrap(ptr) {
        const obj = Object.create(Stroke.prototype);
        obj.__wbg_ptr = ptr;
        StrokeFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        StrokeFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_stroke_free(ptr, 0);
    }
    /**
     * The line cap of a `solid` stroke (`"round"`, `"square"` or `"butt"`),
     * or `undefined`.
     * @returns {string | undefined}
     */
    get cap() {
        const ret = wasm.stroke_cap(this.__wbg_ptr);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * A fresh copy of this stroke.
     * @returns {Stroke}
     */
    clone() {
        const ret = wasm.stroke_clone(this.__wbg_ptr);
        return Stroke.__wrap(ret);
    }
    /**
     * The stroke `color`.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.stroke_color(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Color.__wrap(ret[0]);
    }
    /**
     * The dash pattern (in output units) of a `solid` stroke, or
     * `undefined`.
     * @returns {Float64Array | undefined}
     */
    get dash() {
        const ret = wasm.stroke_dash(this.__wbg_ptr);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        let v1;
        if (ret[0] !== 0) {
            v1 = getArrayF64FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 8, 8);
        }
        return v1;
    }
    /**
     * Whether `other` is a `Stroke` with equal values.
     * @param {Stroke} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Stroke);
        const ret = wasm.stroke_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * `Stroke.fromFill(color)` — the unpainted-pen quirk: the stroke falls
     * back to the fill colour at the one-pixel form.
     * @param {Color} color
     * @returns {Stroke}
     */
    static fromFill(color) {
        _assertClass(color, Color);
        const ret = wasm.stroke_fromFill(color.__wbg_ptr);
        return Stroke.__wrap(ret);
    }
    /**
     * The line join of a `solid` stroke (`"round"`, `"bevel"` or
     * `"miter"`), or `undefined`.
     * @returns {string | undefined}
     */
    get join() {
        const ret = wasm.stroke_join(this.__wbg_ptr);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * The stroke kind: `"solid"`, `"none_with_zero_width"` or `"from_fill"`.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.stroke_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The miter limit of a `solid` stroke whose join is `"miter"`, or
     * `undefined`.
     * @returns {number | undefined}
     */
    get miterLimit() {
        const ret = wasm.stroke_miterLimit(this.__wbg_ptr);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * `Stroke.noneWithZeroWidth()` — stroke suppressed with a zero width
     * (the doubly-unpainted quirk).
     * @returns {Stroke}
     */
    static noneWithZeroWidth() {
        const ret = wasm.stroke_noneWithZeroWidth();
        return Stroke.__wrap(ret);
    }
    /**
     * The stroke opacity (`0.0..=1.0`) of a `solid` stroke.
     * @returns {number}
     */
    get opacity() {
        const ret = wasm.stroke_opacity(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `Stroke.solid(color, width, dash, cap, join, miterLimit, opacity)` —
     * a painted stroke.
     * @param {Color} color
     * @param {Width} width
     * @param {Float64Array | number[] | null | undefined} dash
     * @param {string | null | undefined} cap
     * @param {string | null | undefined} join
     * @param {number | null | undefined} miter_limit
     * @param {number} opacity
     * @returns {Stroke}
     */
    static solid(color, width, dash, cap, join, miter_limit, opacity) {
        _assertClass(color, Color);
        _assertClass(width, Width);
        const val4 = +(isLikeNone(miter_limit) ? 0 : miter_limit);
        const val5 = +opacity;
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = isLikeNone(dash) ? 0 : passArrayF64ToWasm0(dash, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(cap) ? 0 : passStringToWasm0(cap, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(join) ? 0 : passStringToWasm0(join, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 8, 8); }
            throw e;
        }
        const ret = wasm.stroke_solid(color.__wbg_ptr, width.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, !isLikeNone(miter_limit), val4, val5);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Stroke.__wrap(ret[0]);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.stroke_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The resolved `width` of a `solid` stroke.
     * @returns {Width}
     */
    get width() {
        const ret = wasm.stroke_width(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Width.__wrap(ret[0]);
    }
}
if (Symbol.dispose) Stroke.prototype[Symbol.dispose] = Stroke.prototype.free;
exports.Stroke = Stroke;

/**
 * A text run in output space: resolved placement, font identity, anchors,
 * and content.
 *
 * `anchor` is `"start"`, `"middle"` or `"end"`; `baseline` is `"at_y"` or
 * `"raised"`. `color` defaults to black (`Color(0, 0, 0)`) in the
 * TypeScript wrapper.
 */
class TextDraw {
    static __wrap(ptr) {
        const obj = Object.create(TextDraw.prototype);
        obj.__wbg_ptr = ptr;
        TextDrawFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        TextDrawFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_textdraw_free(ptr, 0);
    }
    /**
     * The horizontal anchor: `"start"`, `"middle"` or `"end"`.
     * @returns {string}
     */
    get anchor() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.textdraw_anchor(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The vertical placement: `"at_y"` or `"raised"`.
     * @returns {string}
     */
    get baseline() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.textdraw_baseline(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * A fresh copy of this text run.
     * @returns {TextDraw}
     */
    clone() {
        const ret = wasm.textdraw_clone(this.__wbg_ptr);
        return TextDraw.__wrap(ret);
    }
    /**
     * The run colour.
     * @returns {Color}
     */
    get color() {
        const ret = wasm.textdraw_color(this.__wbg_ptr);
        return Color.__wrap(ret);
    }
    /**
     * The text content.
     * @returns {string}
     */
    get content() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.textdraw_content(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The run's resolved device facts, if any.
     * @returns {TextRun | undefined}
     */
    get deviceRun() {
        const ret = wasm.textdraw_deviceRun(this.__wbg_ptr);
        return ret === 0 ? undefined : TextRun.__wrap(ret);
    }
    /**
     * Whether `other` is a `TextDraw` with equal values.
     * @param {TextDraw} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, TextDraw);
        const ret = wasm.textdraw_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The font family identity, or `undefined` when the run carries none.
     * @returns {string | undefined}
     */
    get face() {
        const ret = wasm.textdraw_face(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Whether the run continues the previous run's font state.
     * @returns {boolean}
     */
    get fontContinuation() {
        const ret = wasm.textdraw_fontContinuation(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The resolved font height in output units.
     * @returns {number}
     */
    get fontHeight() {
        const ret = wasm.textdraw_fontHeight(this.__wbg_ptr);
        return ret;
    }
    /**
     * Whether the run is italic.
     * @returns {boolean}
     */
    get italic() {
        const ret = wasm.textdraw_italic(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The recovered native font facts, if any.
     * @returns {TextNative | undefined}
     */
    get native() {
        const ret = wasm.textdraw_native(this.__wbg_ptr);
        return ret === 0 ? undefined : TextNative.__wrap(ret);
    }
    /**
     * A text run: placement (`x`, `y`, `font_height`), `content`, and the
     * optional font facts.
     * @param {number} x
     * @param {number} y
     * @param {number} font_height
     * @param {string} content
     * @param {string | null | undefined} face
     * @param {Color | null | undefined} color
     * @param {number | null | undefined} rotation
     * @param {boolean} italic
     * @param {boolean} underline
     * @param {boolean} strikeout
     * @param {number} weight
     * @param {string} anchor
     * @param {string} baseline
     * @param {TextNative | null | undefined} native
     * @param {boolean} font_continuation
     * @param {TextRun | null} [device_run]
     */
    constructor(x, y, font_height, content, face, color, rotation, italic, underline, strikeout, weight, anchor, baseline, native, font_continuation, device_run) {
        const val8 = +x;
        const val9 = +y;
        const val10 = +font_height;
        const val11 = +(isLikeNone(rotation) ? 0 : rotation);
        const val12 = +italic;
        const val13 = +underline;
        const val14 = +strikeout;
        const val15 = +weight;
        const val16 = +font_continuation;
        let ptr0, len0, ptr1, len1, ptr2 = 0, ptr3, len3, ptr4, len4, ptr5 = 0, ptr6 = 0;
        try {
            ptr0 = passStringToWasm0(content, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(face) ? 0 : passStringToWasm0(face, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            if (!isLikeNone(color)) {
                _assertClass(color, Color);
                ptr2 = color.__destroy_into_raw();
            }
            ptr3 = passStringToWasm0(anchor, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = passStringToWasm0(baseline, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len4 = WASM_VECTOR_LEN;
            if (!isLikeNone(native)) {
                _assertClass(native, TextNative);
                ptr5 = native.__destroy_into_raw();
            }
            if (!isLikeNone(device_run)) {
                _assertClass(device_run, TextRun);
                ptr6 = device_run.__destroy_into_raw();
            }
        } catch (e) {
            if (ptr6) wasm.__wbg_textrun_free(ptr6, 1);
            if (ptr5) wasm.__wbg_textnative_free(ptr5, 1);
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) wasm.__wbg_color_free(ptr2, 1);
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.textdraw_new(val8, val9, val10, ptr0, len0, ptr1, len1, ptr2, !isLikeNone(rotation), val11, val12, val13, val14, val15, ptr3, len3, ptr4, len4, ptr5, val16, ptr6);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        TextDrawFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The whole-degree rotation, when the font carries an escapement.
     * @returns {number | undefined}
     */
    get rotation() {
        const ret = wasm.textdraw_rotation(this.__wbg_ptr);
        return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
    }
    /**
     * Whether the run is struck out.
     * @returns {boolean}
     */
    get strikeout() {
        const ret = wasm.textdraw_strikeout(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.textdraw_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Whether the run is underlined.
     * @returns {boolean}
     */
    get underline() {
        const ret = wasm.textdraw_underline(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The font weight (zero weights are omitted at emission).
     * @returns {number}
     */
    get weight() {
        const ret = wasm.textdraw_weight(this.__wbg_ptr);
        return ret;
    }
    /**
     * The run's x coordinate in output space.
     * @returns {number}
     */
    get x() {
        const ret = wasm.textdraw_x(this.__wbg_ptr);
        return ret;
    }
    /**
     * The run's y coordinate in output space.
     * @returns {number}
     */
    get y() {
        const ret = wasm.textdraw_y(this.__wbg_ptr);
        return ret;
    }
}
if (Symbol.dispose) TextDraw.prototype[Symbol.dispose] = TextDraw.prototype.free;
exports.TextDraw = TextDraw;

/**
 * The recovered native font facts of a canonical rotated text run.
 */
class TextNative {
    static __wrap(ptr) {
        const obj = Object.create(TextNative.prototype);
        obj.__wbg_ptr = ptr;
        TextNativeFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        TextNativeFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_textnative_free(ptr, 0);
    }
    /**
     * A fresh copy of these facts.
     * @returns {TextNative}
     */
    clone() {
        const ret = wasm.textnative_clone(this.__wbg_ptr);
        return TextNative.__wrap(ret);
    }
    /**
     * Whether `other` is a `TextNative` with equal values.
     * @param {TextNative} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, TextNative);
        const ret = wasm.textnative_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The escapement in tenths of a degree.
     * @returns {number}
     */
    get escapement() {
        const ret = wasm.textnative_escapement(this.__wbg_ptr);
        return ret;
    }
    /**
     * The recovered native height, if any.
     * @returns {number | undefined}
     */
    get height() {
        const ret = wasm.textnative_height(this.__wbg_ptr);
        return ret[0] === 0 ? undefined : ret[1];
    }
    /**
     * Recovered native font facts: the escapement (tenths of a degree) and
     * the optional native height and baseline.
     * @param {number} escapement
     * @param {number | null} [height]
     * @param {number | null} [y]
     */
    constructor(escapement, height, y) {
        const ret = wasm.textnative_new(escapement, !isLikeNone(height), isLikeNone(height) ? 0 : height, !isLikeNone(y), isLikeNone(y) ? 0 : y);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        TextNativeFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.textnative_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The recovered native baseline, if any.
     * @returns {number | undefined}
     */
    get y() {
        const ret = wasm.textnative_y(this.__wbg_ptr);
        return ret[0] === 0 ? undefined : ret[1];
    }
}
if (Symbol.dispose) TextNative.prototype[Symbol.dispose] = TextNative.prototype.free;
exports.TextNative = TextNative;

/**
 * A text run's resolved device facts: the declared bounds, the reference
 * point, the selected font identity bytes, and the alignment mode.
 */
class TextRun {
    static __wrap(ptr) {
        const obj = Object.create(TextRun.prototype);
        obj.__wbg_ptr = ptr;
        TextRunFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        TextRunFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_textrun_free(ptr, 0);
    }
    /**
     * The alignment mode.
     * @returns {number}
     */
    get align() {
        const ret = wasm.textrun_align(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * The declared run bounds (device units).
     * @returns {DeviceRect}
     */
    get bounds() {
        const ret = wasm.textrun_bounds(this.__wbg_ptr);
        return DeviceRect.__wrap(ret);
    }
    /**
     * A fresh copy of these device facts.
     * @returns {TextRun}
     */
    clone() {
        const ret = wasm.textrun_clone(this.__wbg_ptr);
        return TextRun.__wrap(ret);
    }
    /**
     * Whether `other` is a `TextRun` with equal values.
     * @param {TextRun} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, TextRun);
        const ret = wasm.textrun_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The selected font identity bytes.
     * @returns {Uint8Array}
     */
    get font() {
        const ret = wasm.textrun_font(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * Resolved device facts from its bounds, reference point, font identity
     * bytes, and alignment mode.
     * @param {DeviceRect} bounds
     * @param {DevicePoint} reference
     * @param {Uint8Array | number[]} font
     * @param {number} align
     */
    constructor(bounds, reference, font, align) {
        _assertClass(bounds, DeviceRect);
        _assertClass(reference, DevicePoint);
        const val2 = +align;
        const ptr0 = passArray8ToWasm0(font, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.textrun_new(bounds.__wbg_ptr, reference.__wbg_ptr, ptr0, len0, val2);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        TextRunFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * The reference point (device units).
     * @returns {DevicePoint}
     */
    get reference() {
        const ret = wasm.textrun_reference(this.__wbg_ptr);
        return DevicePoint.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.textrun_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) TextRun.prototype[Symbol.dispose] = TextRun.prototype.free;
exports.TextRun = TextRun;

/**
 * A resolved stroke width.
 *
 * `kind` is `"one_pixel"`, `"one_legacy"`, `"scaled"`, `"count"` or
 * `"zero"`; `value` is the width of a `"scaled"` or `"count"` width.
 */
class Width {
    static __wrap(ptr) {
        const obj = Object.create(Width.prototype);
        obj.__wbg_ptr = ptr;
        WidthFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        WidthFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_width_free(ptr, 0);
    }
    /**
     * A fresh copy of this width.
     * @returns {Width}
     */
    clone() {
        const ret = wasm.width_clone(this.__wbg_ptr);
        return Width.__wrap(ret);
    }
    /**
     * `Width.count(value)` — a raw count width (an unscaled integer).
     * @param {number} value
     * @returns {Width}
     */
    static count(value) {
        const ret = wasm.width_count(value);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Width.__wrap(ret[0]);
    }
    /**
     * Whether `other` is a `Width` of the same kind with equal values.
     * @param {Width} other
     * @returns {boolean}
     */
    equals(other) {
        _assertClass(other, Width);
        const ret = wasm.width_equals(this.__wbg_ptr, other.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * The width form.
     * @returns {string}
     */
    get kind() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.width_kind(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * `Width.oneLegacy()` — the legacy numeric one form.
     * @returns {Width}
     */
    static oneLegacy() {
        const ret = wasm.width_oneLegacy();
        return Width.__wrap(ret);
    }
    /**
     * `Width.onePixel()` — the literal one-pixel width.
     * @returns {Width}
     */
    static onePixel() {
        const ret = wasm.width_onePixel();
        return Width.__wrap(ret);
    }
    /**
     * `Width.scaled(value)` — a scaled width in output units.
     * @param {number} value
     * @returns {Width}
     */
    static scaled(value) {
        const ret = wasm.width_scaled(value);
        return Width.__wrap(ret);
    }
    /**
     * @returns {string}
     */
    toString() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.width_toString(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * The width value of a `"scaled"` or `"count"` width.
     * @returns {number}
     */
    get value() {
        const ret = wasm.width_value(this.__wbg_ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0];
    }
    /**
     * `Width.zero()` — the zero width.
     * @returns {Width}
     */
    static zero() {
        const ret = wasm.width_zero();
        return Width.__wrap(ret);
    }
}
if (Symbol.dispose) Width.prototype[Symbol.dispose] = Width.prototype.free;
exports.Width = Width;

/**
 * The package version (`"0.1.0"`), from `Cargo.toml`.
 * @returns {string}
 */
function version() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.version();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}
exports.version = version;
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_02b8ce375795f720: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg___wbindgen_throw_5fdf39e2e70b75b3: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_gradientstop_new: function(arg0) {
            const ret = GradientStop.__wrap(arg0);
            return ret;
        },
        __wbg_gradientstop_unwrap: function(arg0) {
            const ret = GradientStop.__unwrap(arg0);
            return ret;
        },
        __wbg_item_new: function(arg0) {
            const ret = Item.__wrap(arg0);
            return ret;
        },
        __wbg_item_unwrap: function(arg0) {
            const ret = Item.__unwrap(arg0);
            return ret;
        },
        __wbg_lossentry_new: function(arg0) {
            const ret = LossEntry.__wrap(arg0);
            return ret;
        },
        __wbg_lossentry_unwrap: function(arg0) {
            const ret = LossEntry.__unwrap(arg0);
            return ret;
        },
        __wbg_segment_new: function(arg0) {
            const ret = Segment.__wrap(arg0);
            return ret;
        },
        __wbg_segment_unwrap: function(arg0) {
            const ret = Segment.__unwrap(arg0);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./eikogram_wasm_bg.js": import0,
    };
}

const ArcFormFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_arcform_free(ptr, 1));
const ArrangementFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_arrangement_free(ptr, 1));
const BareRectFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_barerect_free(ptr, 1));
const CanvasFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_canvas_free(ptr, 1));
const ClipDefFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_clipdef_free(ptr, 1));
const ClipShapeFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_clipshape_free(ptr, 1));
const ColorFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_color_free(ptr, 1));
const DeviceBrushFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_devicebrush_free(ptr, 1));
const DevicePaintFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_devicepaint_free(ptr, 1));
const DevicePenFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_devicepen_free(ptr, 1));
const DevicePointFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_devicepoint_free(ptr, 1));
const DeviceRectFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_devicerect_free(ptr, 1));
const DrawFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_draw_free(ptr, 1));
const DrawBodyFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_drawbody_free(ptr, 1));
const DrawingFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_drawing_free(ptr, 1));
const FillFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_fill_free(ptr, 1));
const FillStyleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_fillstyle_free(ptr, 1));
const GradientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_gradient_free(ptr, 1));
const GradientPointFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_gradientpoint_free(ptr, 1));
const GradientStopFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_gradientstop_free(ptr, 1));
const HatchPatternDefFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_hatchpatterndef_free(ptr, 1));
const ImageDrawFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_imagedraw_free(ptr, 1));
const ItemFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_item_free(ptr, 1));
const LossEntryFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_lossentry_free(ptr, 1));
const LossReportFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_lossreport_free(ptr, 1));
const MatrixFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_matrix_free(ptr, 1));
const PathDrawFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_pathdraw_free(ptr, 1));
const PathGeometryFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_pathgeometry_free(ptr, 1));
const PathPaintFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_pathpaint_free(ptr, 1));
const PathProgramFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_pathprogram_free(ptr, 1));
const PreambleFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_preamble_free(ptr, 1));
const ProvenanceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_provenance_free(ptr, 1));
const RasterFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_raster_free(ptr, 1));
const RasterPatternDefFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_rasterpatterndef_free(ptr, 1));
const SegmentFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_segment_free(ptr, 1));
const ShapeDrawFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_shapedraw_free(ptr, 1));
const StrokeFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_stroke_free(ptr, 1));
const TextDrawFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_textdraw_free(ptr, 1));
const TextNativeFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_textnative_free(ptr, 1));
const TextRunFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_textrun_free(ptr, 1));
const WidthFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_width_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

function _assertClass(instance, klass) {
    if (!(instance instanceof klass)) {
        throw new Error(`expected instance of ${klass.name}`);
    }
}

function getArrayF64FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getFloat64ArrayMemory0().subarray(ptr / 8, ptr / 8 + len);
}

function getArrayJsValueFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
    }
    wasm.__externref_drop_slice(ptr, len);
    return result;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

let cachedFloat64ArrayMemory0 = null;
function getFloat64ArrayMemory0() {
    if (cachedFloat64ArrayMemory0 === null || cachedFloat64ArrayMemory0.byteLength === 0) {
        cachedFloat64ArrayMemory0 = new Float64Array(wasm.memory.buffer);
    }
    return cachedFloat64ArrayMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    if (len <= 12) {
        const mem = getUint8ArrayMemory0();
        const end = ptr + len;
        let str = '';
        let i = ptr;
        for (; i + 4 <= end; i += 4) {
            const a = mem[i], b = mem[i + 1], c = mem[i + 2], d = mem[i + 3];
            if ((a | b | c | d) > 0x7F) break;
            str += String.fromCharCode(a, b, c, d);
        }
        for (; i < end; i++) {
            if (mem[i] > 0x7F) break;
            str += String.fromCharCode(mem[i]);
        }
        if (i === end) return str;
    }
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayF64ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 8, 8) >>> 0;
    getFloat64ArrayMemory0().set(arg, ptr / 8);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
function decodeText(bytes) {
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

const wasmPath = `${__dirname}/eikogram_wasm_bg.wasm`;
const wasmBytes = require('fs').readFileSync(wasmPath);
const wasmModule = new WebAssembly.Module(wasmBytes);
let wasmInstance = new WebAssembly.Instance(wasmModule, __wbg_get_imports());
let wasm = wasmInstance.exports;
wasm.__wbindgen_start();
