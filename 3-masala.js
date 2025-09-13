const a = parseFloat(process.argv[2])
const op = process.argv[3]
const b = parseFloat(process.argv[4])
if (isNaN(a) || isNaN(b) || !op) {
  console.log("Foydalanish: node 3-masala.js <son1> <amal> <son2>")
  process.exit(1)
}
if (op === "+") {
  console.log(`Natija: ${a + b}`)
} else if (op === "-") {
  console.log(`Natija: ${a - b}`)
} else if (op === "*") {
  console.log(`Natija: ${a * b}`)
} else if (op === "/" || op.toLowerCase() === "div") {
  if (b === 0) {
    console.log("0 ga bo'lish mumkin emas!")
  } else {
    console.log(`Natija: ${a / b}`)
  }
} else {
  console.log("Xatolik: amal faqat +  -  *  /  yoki div bo'lishi kerak")
}
///// Ustoz Ko'paytirish belgisi terminalda "*" shunday yozing!!! 
/////// Bo'lish belgisi o'rniga div so'zini yozing aks holda umuman ishlamaydi
/// Qolganlari to'gri