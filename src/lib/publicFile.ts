import { existsSync } from "node:fs"
import { join } from "node:path"

/**
 * Indica si un archivo existe dentro de /public (se evalúa al compilar).
 * Sirve para mostrar placeholders mientras faltan capturas, el CV o la imagen OG.
 */
export function publicFileExists(path: string): boolean {
  return existsSync(join(process.cwd(), "public", path))
}
