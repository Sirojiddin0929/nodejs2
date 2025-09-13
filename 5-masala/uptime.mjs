import os from "os"
export function getUptime() {
  const a = os.uptime()
  const h = Math.floor(a / 3600)
  const m = Math.floor((a % 3600) / 60)
  const s = Math.floor(a % 60)
  return `System uptime: ${h}h ${m}m ${s}s`
}
