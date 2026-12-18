/** Preserve the public configuration error identity across typed validators. */
export class ConfigError extends Error {
  constructor(message: string) {
super(`dsh-ops-compat config: ${message}`)
    this.name = 'ConfigError'
  }
}
