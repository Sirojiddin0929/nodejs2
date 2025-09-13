export function arrayToObject(arr) {
  if (!Array.isArray(arr)) {
    throw new Error("Argument massiv bo'lishi kerak")
  }
  return Object.fromEntries(arr)
}
