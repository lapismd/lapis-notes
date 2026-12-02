import type { PluginServiceCall, PluginServiceValue } from "./plugin-services";
const MAX_BYTES = 1024 * 1024;
const encoder = new TextEncoder();

/** Copy JSON data without invoking accessors, toJSON hooks or host objects. */
export function copyServiceValue(value: unknown): PluginServiceValue {
  let nodes = 0,
    bytes = 0;
  const ancestors = new Set<object>();
  function copy(value: unknown, depth: number): PluginServiceValue {
    if (++nodes > 16384 || depth > 32)
      throw Error("Native service payload exceeds bounds");
    if (value === null || typeof value === "boolean") return value;
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string") {
      if (
        value.length > MAX_BYTES ||
        (bytes += encoder.encode(value).byteLength) > MAX_BYTES
      )
        throw Error("Native service payload exceeds bounds");
      return value;
    }
    if (typeof value !== "object" || !value || ancestors.has(value))
      throw Error("Invalid native service JSON payload");
    const array = Array.isArray(value);
    if (
      !array &&
      ![Object.prototype, null].includes(Object.getPrototypeOf(value))
    )
      throw Error("Invalid native service JSON object");
    ancestors.add(value);
    const descriptors = Object.getOwnPropertyDescriptors(value);
    const output: Record<string, PluginServiceValue> = Object.create(null);
    const items: PluginServiceValue[] = [];
    if (array && value.length > 16384)
      throw Error("Native service payload exceeds bounds");
    const keys = array
      ? Array.from({ length: value.length }, (_, i) => String(i))
      : Object.keys(descriptors).filter((key) => descriptors[key].enumerable);
    for (const key of keys) {
      const field = descriptors[key];
      if (!field || !("value" in field))
        throw Error(
          "Native service payload cannot contain accessors or sparse arrays",
        );
      if (
        key.length > MAX_BYTES ||
        (bytes += encoder.encode(key).byteLength) > MAX_BYTES
      )
        throw Error("Native service payload exceeds bounds");
      const item = copy(field.value, depth + 1);
      if (array) items.push(item);
      else output[key] = item;
    }
    ancestors.delete(value);
    return array ? items : output;
  }
  const result = copy(value, 0);
  if (encoder.encode(JSON.stringify(result)).byteLength > MAX_BYTES)
    throw Error("Native service payload exceeds bounds");
  return result;
}

export function copyServiceCall(call: PluginServiceCall): PluginServiceCall {
  const value = copyServiceValue(call);
  if (
    !value ||
    Array.isArray(value) ||
    typeof value !== "object" ||
    Object.keys(value).some(
      (key) => !["service", "version", "operation", "input"].includes(key),
    ) ||
    typeof value.service !== "string" ||
    !/^[a-z][a-z0-9-]{0,63}$/.test(value.service) ||
    typeof value.operation !== "string" ||
    !/^[a-z][a-z0-9.-]{0,95}$/.test(value.operation) ||
    typeof value.version !== "number" ||
    !Number.isInteger(value.version) ||
    value.version < 1 ||
    value.version > 65535 ||
    !("input" in value)
  ) {
    throw Error("Invalid native service request");
  }
  return value as unknown as PluginServiceCall;
}
