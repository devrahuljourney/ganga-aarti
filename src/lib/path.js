export const getIn = (object, path) => path.reduce((value, key) => (value == null ? undefined : value[key]), object);

export function setIn(object, path, value) {
  if (!path.length) return value;
  const [key, ...rest] = path;
  const copy = Array.isArray(object) ? [...object] : { ...object };
  copy[key] = setIn(object?.[key] ?? (typeof rest[0] === 'number' ? [] : {}), rest, value);
  return copy;
}
