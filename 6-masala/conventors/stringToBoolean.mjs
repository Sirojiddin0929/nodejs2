export function stringToBoolean(str) {
  if (typeof str !== "string") {
    throw new Error("Argument satr bolishi kerak")
  }
  const lower = str.trim().toLowerCase()
  return lower === "true" || lower === "1" || lower === "yes"
}
