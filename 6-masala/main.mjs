import { objectToArray, arrayToObject, stringToBoolean } from "./conventors/index.mjs"
const turi = process.argv[2]
const qiymat = process.argv[3]
if (!turi || !qiymat) {
  console.log("Foydalanish:")
  console.log('  node main.mjs Object "{\\"name\\":\\"Ali\\"}"')
  console.log("  node main.mjs Array \"[['name','Ali']]\"")
  console.log('  node main.mjs String "true"')
  process.exit(1)
}
try {
  let result

  switch (turi.toLowerCase()) {
    case "object":
      result = objectToArray(JSON.parse(qiymat))
      break
    case "array":
      result = arrayToObject(JSON.parse(qiymat))
      break
    case "string":
      result = stringToBoolean(qiymat)
      break
    default:
      throw new Error("Tur notogri! Faqat Object, Array yoki String")
  }

  console.log("Natija:", result)
} catch (err) {
  console.error("Xatolik:", err.message)
}
