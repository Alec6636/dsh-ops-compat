/**
 * Identify the agent preset a live Agent was composed from.
 *
 * The preset id is the only authority for which OPS mode applies: a preset is a
 * scoped plugin composition, and a prompt or tool name is not a preset identity.
 * The value comes from the public preset registry when that service is mounted;
 * hosts without a preset roster fall back to the session projection or the frozen
 * session header. A host with no preset registry at all is a single-composition
 * deployment (headless/SDK), which this plugin treats as the built-in Standard
 * composition so OPS keeps working there.
 */
import type { Context } from '../adapter/dsh/types.js'
import type { Agent } from '../adapter/dsh/types.js'

interface PresetRegistry {
  composedPreset(ctx: Context): string | undefined
  readonly defaultId?: unknown
}
interface SessionProjections { stateOf(session: unknown, key: string): unknown }
interface SessionDataService {
  getState(view: unknown, key: string): { value: unknown, meta: { error: boolean } } | undefined
}
interface AgentSession { readonlyView?(): unknown, header?: { agentPreset?: unknown } }


/** Read an optional service by name without requiring its type package at load time. */
function service<T>(ctx: Context, name: string): T | undefined {
  try {
    const getter = (ctx as unknown as { get?: (key: string) => unknown }).get
    const value = typeof getter === 'function' ? Reflect.apply(getter, ctx, [name]) : undefined
    return value === undefined || value === null ? undefined : value as T
  } catch { return undefined }
}

/**
 * The preset id an Agent is currently composed from.
 * @param ctx - a context on the same Cordis root as the Agent.
 * @param agent - the live Agent.
 * @returns the preset id, or undefined when the host composes no preset for it.
 */
export function presetOf(ctx: Context, agent: Agent): string | undefined {
  const registry = service<PresetRegistry>(ctx, 'agentPresets')
  if (registry !== undefined) {
    try {
      const id = registry.composedPreset?.(agent.ctx)
      if (typeof id === 'string' && id !== '') return id
    } catch { /* a collected generation is not a preset for this Agent */ }
  }
  const data = service<SessionDataService>(ctx, 'sessionData')
  try {
    const session = agent.session as AgentSession | undefined
    if (data && session?.readonlyView) {
      const entry = data.getState(session.readonlyView(), 'agentPreset')
      // A failed transition leaves only the previously accepted prefix.
      if (entry && !entry.meta.error && typeof entry.value === 'string' && entry.value !== '') return entry.value
    }
  } catch { /* session data unavailable */ }
  const projections = service<SessionProjections>(ctx, 'sessionProjections')
  try {
    const state = projections?.stateOf?.(agent.session, 'agentPreset')
    if (typeof state === 'string' && state !== '') return state
  } catch { /* projection unavailable */ }
  const header = (agent.session as AgentSession | undefined)?.header
  const declared = header?.agentPreset
  return typeof declared === 'string' && declared !== '' ? declared : undefined
}

/** Whether the host has explicit preset compositions; headless fallback is consumer policy. */
export function hasPresetRegistry(ctx: Context): boolean { return service<PresetRegistry>(ctx, 'agentPresets') !== undefined }

/**
 * Whether the mounted registry actually has a default preset roster.
 *
 * DSH 0.3 headless mounts `agentPresets` even though its composition has no
 * preset roster: `composedPreset` stays undefined and `defaultId` is unset.
 * Such a deployment is still the single-composition Standard host described
 * above. A registry that does declare a default keeps the strict answer:
 * an unbound Agent there is not silently assigned to a built-in mode.
 */
export function hasPresetRoster(ctx: Context): boolean {
  const registry = service<PresetRegistry>(ctx, 'agentPresets')
  if (registry === undefined) return false
  try {
    return typeof registry.defaultId === 'string' && registry.defaultId !== ''
  } catch {
    // A registry that exists but cannot state its default is an explicit
    // host, not one of the roster-less single-composition deployments.
    return true
  }
}
