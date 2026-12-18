/**
 * Regression coverage for DSH 0.3 headless and older single-composition hosts.
 *
 * DSH 0.3 headless mounts the `agentPresets` service without composing a
 * preset roster: `composedPreset()` and `defaultId` are both undefined. Older
 * headless/SDK hosts mount no registry at all. Both must resolve to Standard,
 * while a registry with an actual default roster keeps rejecting unbound agents.
 */
import strict from 'node:assert'
import { hasPresetRegistry, hasPresetRoster } from '../lib/consumer/identity.js'
import { modeOf } from '../lib/presets/detect.js'

const context = services => ({ get: name => services[name] })
const agent = { ctx: {}, session: { header: {} } }
let checks = 0

function expects(services, roster, mode) {
  const ctx = context(services)
  strict.equal(hasPresetRegistry(ctx), services.agentPresets !== undefined)
  strict.equal(hasPresetRoster(ctx), roster)
  strict.equal(modeOf(ctx, agent), mode)
  checks += 1
}

// Pre-registry headless/SDK host.
expects({}, false, 'standard')
// DSH 0.3 headless: registry service mounted, no roster and no default.
expects({ agentPresets: { composedPreset: () => undefined } }, false, 'standard')
expects({ agentPresets: { composedPreset: () => undefined, defaultId: undefined } }, false, 'standard')
expects({ agentPresets: { composedPreset: () => undefined, defaultId: '' } }, false, 'standard')
// Explicit roster: an unbound agent is not assigned a built-in mode.
expects({ agentPresets: { composedPreset: () => undefined, defaultId: 'standard' } }, true, undefined)
expects({
  agentPresets: {
    composedPreset: () => undefined,
    get defaultId() { throw new Error('registry state unavailable') },
  },
}, true, undefined)
// Bound agents still resolve from the registry, with or without a roster default.
expects({ agentPresets: { composedPreset: () => 'standard' } }, false, 'standard')
expects({ agentPresets: { composedPreset: () => 'ops-ptc', defaultId: 'standard' } }, true, 'ops-ptc')
// A roster does not turn an unknown preset name into Standard.
expects({ agentPresets: { composedPreset: () => 'unknown', defaultId: 'standard' } }, true, undefined)

console.log(`preset-roster-compat: ${checks} checks passed`)
