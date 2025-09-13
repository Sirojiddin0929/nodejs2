import { getFreeMemory } from "./memory.mjs"
import { getProcessInfo } from "./process.mjs"
import { getUptime } from "./uptime.mjs"
export function showSystemInfo() {
  console.log(getFreeMemory())
  console.log("Process info:", getProcessInfo())
  console.log(getUptime())
}
