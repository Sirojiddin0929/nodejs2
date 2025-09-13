const os = require("os")
const arg = process.argv[2]
if (!arg) {
  console.log("No command provided")
  process.exit(1)
}
if (arg === "check-memory") {

  const freeMB = (os.freemem() / 1024 / 1024).toFixed(2)
  const freeGB = (os.freemem() / 1024 / 1024 / 1024).toFixed(2)

  console.log(`Free memory: ${freeMB} MB (${freeGB} GB)`)
} else {
  console.log("Unknown command. Faqat 'check-memory' ni yozing.")
}
