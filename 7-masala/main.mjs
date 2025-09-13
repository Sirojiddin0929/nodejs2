import { dataOperations, stringOperations } from "./src/index.mjs"
const a = process.argv[2]
const qiymat = process.argv[3]
const plus = process.argv[4]
try {
  let result
  switch (a) {
    case "filter":
      result = dataOperations.filterArray(JSON.parse(qiymat), plus)
      break
    case "sort":
      result = dataOperations.sortArray(JSON.parse(qiymat))
      break
    case "ascii":
      result = stringOperations.convertToASCII(qiymat)
      break
    case "uppercase":
      result = stringOperations.changeCase(qiymat, "uppercase")
      break
    case "lowercase":
      result = stringOperations.changeCase(qiymat, "lowercase")
      break
    default:
      throw new Error("Buyruq noto'g'ri!")
  }
  console.log("Natija:", result)
} catch (err) {
  console.error("Xatolik:", err.message)
}
