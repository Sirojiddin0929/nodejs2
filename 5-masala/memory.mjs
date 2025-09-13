import os from "os"
export function getFreeMemory() {
  const freeMB = (os.freemem() / 1024 / 1024).toFixed(2)
  return `Free memory: ${freeMB} MB`
}
