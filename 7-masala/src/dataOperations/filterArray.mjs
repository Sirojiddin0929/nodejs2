export function filterArray(arr, condition) {
  if (!Array.isArray(arr)) throw new Error("Argument massiv bo'lishi kerak")
  return arr.filter((el) => eval(`${el}${condition}`))
}
