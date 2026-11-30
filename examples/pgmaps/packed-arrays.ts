// A package's long numeric arrays as PGMaps may send them (its scenePosting.ts): `Float64Array`s, NaN for null, their
// buffers handed over by the post and not copied number by number (about a second of the browser's unpacking for a
// capture's package). `unpackArrays` turns them back, in place, into the plain arrays the engine reads: the same
// doubles and nulls, so the package is value for value the one PGMaps packed and nothing downstream changes. A page
// says it takes them in its hello (`ACCEPTS`); a plain package passes through untouched. No DOM, no GPU.
//
// `packed-arrays-v2`: an array may come narrowed instead, `{ $packed: 'uint8' | 'int16' | 'int32' | 'float32', data,
// nullValue, divisor? }` (PGMaps narrows only where that reads back the very doubles: its `narrowNumbers`), read back as
// `data[i] === nullValue || NaN ? null : divisor ? data[i] / divisor : data[i]` (a division, as PGMaps' `readNarrow`:
// that gives the same double). A capture's package posted 38.6 -> 14.5 MB of arrays (PGMaps' Salisbury VP2).

/** What this engine's hello tells PGMaps it takes beyond the plain protocol. */
export const ACCEPTS = ['packed-arrays', 'packed-arrays-v2', 'capture-bearings-v1', 'scene-keys', 'stand-components-v1', 'stand-fields-v1', 'render-options-v1'] as const;

/** A narrowed array (`packed-arrays-v2`). */
export interface NarrowArray { $packed: 'uint8' | 'int16' | 'int32' | 'float32'; data: ArrayLike<number>; nullValue: number; divisor?: number }
const NARROW_KINDS = new Set(['uint8', 'int16', 'int32', 'float32']);
const isNarrow = (v: unknown): v is NarrowArray => {
  const o = v as Partial<NarrowArray> | null;
  return !!o && typeof o === 'object' && typeof o.$packed === 'string' && NARROW_KINDS.has(o.$packed) && ArrayBuffer.isView(o.data) && typeof o.nullValue === 'number';
};
/** A narrowed array's plain values (null where it held `nullValue` or NaN). */
export function readNarrow({ data, nullValue, divisor }: NarrowArray): Array<number | null> {
  const plain = new Array<number | null>(data.length);
  for (let i = 0; i < data.length; i++) {
    const v = data[i];
    plain[i] = v === nullValue || Number.isNaN(v) ? null : divisor ? v / divisor : v;
  }
  return plain;
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value) && !ArrayBuffer.isView(value);

/** Every `Float64Array` and narrowed array in the package back to a plain array (NaN: null), in place. Returns how many it turned. */
export function unpackArrays(value: unknown): number {
  if (Array.isArray(value)) {
    let turned = 0;
    if (value.length && isRecord(value[0])) for (const entry of value) turned += unpackArrays(entry);
    return turned;
  }
  if (!isRecord(value)) return 0;
  let turned = 0;
  for (const name of Object.keys(value)) {
    const entry = value[name];
    if (isNarrow(entry)) {
      value[name] = readNarrow(entry);
      turned++;
    } else if (entry instanceof Float64Array) {
      const plain = new Array<number | null>(entry.length);
      for (let i = 0; i < entry.length; i++) {
        const v = entry[i];
        plain[i] = Number.isNaN(v) ? null : v;
      }
      value[name] = plain;
      turned++;
    } else turned += unpackArrays(entry);
  }
  return turned;
}
