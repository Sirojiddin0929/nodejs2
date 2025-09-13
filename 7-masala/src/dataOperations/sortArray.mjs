export function sortArray(arr) {
  if (!Array.isArray(arr)) throw new Error("Argument massiv bo'lishi kerak")
  return [...arr].sort((a, b) => a - b)
}
