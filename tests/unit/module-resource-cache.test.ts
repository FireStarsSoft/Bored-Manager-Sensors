import { describe, expect, it } from 'vitest'
import { moduleHarness } from '../helpers/module-harness'
import activateSensors from '../../sensors/main/index'

/**
 * What the module costs while nobody is looking at it: nothing. The whole
 * module is one tab-gated fast poller, so a hidden Sensors page has to leave
 * the probe stopped rather than keep reading every chip on the machine for a
 * page nobody has open.
 *
 * Split out of the app repository's
 * tests/unit/shared/module-resource-cache.test.ts, which covered several
 * modules in one file, when this module moved to its own repository.
 */

describe('module visibility gating', () => {
  it('stops the fast probe while every Sensors surface is hidden', () => {
    const answer = (): { stdout: string; stderr: string; code: number } => ({
      stdout: '',
      stderr: '',
      code: 0
    })

    const sensors = moduleHarness('sensors', answer, { mode: 'tab', tabActive: false })
    activateSensors(sensors.ctx).applyPollers?.()
    expect(sensors.pollers[0].start).not.toHaveBeenCalled()
    expect(sensors.pollers[0].stop).toHaveBeenCalled()
  })

  it('runs it again as soon as one of them is open', () => {
    const answer = (): { stdout: string; stderr: string; code: number } => ({
      stdout: '',
      stderr: '',
      code: 0
    })

    const sensors = moduleHarness('sensors', answer, { mode: 'tab', tabActive: true })
    activateSensors(sensors.ctx).applyPollers?.()
    expect(sensors.pollers[0].start).toHaveBeenCalled()
  })
})
