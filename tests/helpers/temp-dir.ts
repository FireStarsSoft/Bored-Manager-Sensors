import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

/**
 * A copy of the app repository's tests/helpers/temp-dir.ts, carried here with
 * the test that needs it rather than depended on: it is test scaffolding, not
 * part of the SDK a module compiles against, so it is not in sdk.lock.json and
 * this repository owns it.
 */

export interface TestTempDir {
  path: string
  cleanup(): void
}

/**
 * Creates a test-owned folder under the OS temp directory. Production data/
 * and modules/ are never suitable scratch locations for tests.
 */
export function createTestTempDir(label = 'case'): TestTempDir {
  const path = mkdtempSync(join(tmpdir(), `bored-manager-${label}-`))
  let removed = false
  return {
    path,
    cleanup: () => {
      if (removed) return
      removed = true
      rmSync(path, { recursive: true, force: true })
    }
  }
}
