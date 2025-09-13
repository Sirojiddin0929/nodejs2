export function convertToASCII(str) {
  if (typeof str !== "string") throw new Error("Argument satr bo'lishi kerak")
  return str.split("").map((ch) => ch.charCodeAt(0))
}
