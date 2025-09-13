export function objectToArray(obj) {
  if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
    throw new Error("Argument obyekt bo'lishi kerak")
  }
  return Object.entries(obj)
}
