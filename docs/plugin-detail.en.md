# dsh-ops-compat

`dsh-ops-compat` is a community-maintained DSH tool-enhancement plugin for DSH **0.2.2 through 0.3.0**, including the `0.3.0` pre-releases and `0.3.0-rc.5`. It adds compact `ops_*` file tools and optional Bash to reduce token use, with a small integration surface and low intrusion into other plugins.

- **Independent package identity.** The npm package, plugin row and CLI binary are all named `dsh-ops-compat` and can be installed alongside other community builds.
- **Optional Bash on Windows.** `ops_bash` follows DSH-native Bash semantics and replaces the official PowerShell row only when explicitly enabled for a preset. Compatibility mode keeps the host tools.
- **Preset-aware OPS tools.** Standard, PTC, Cordis and the plugin-registered OPS PTC preset gain the tools they are permitted to see. Every switch can be turned off; Minimal keeps its concise style and receives only dynamic loading when enabled.
- **Progressive disclosure.** DSH's reserved dynamic tool-loading path can expose advanced capabilities (document reading, large multi-file edits and batch work) only when requested, reducing common-case token use without inflating the system prompt.
- **Hong Kong Traditional Chinese.** On hosts with the `addLanguage` API, choose **繁體中文（香港）** in DSH language settings. Its dictionary and plugin-owned pages use Hong Kong wording; older hosts retain English and Simplified Chinese support.

Open **Plugins**, select the `dsh-ops-compat` row, then open its settings page. Bundle switches sit above per-preset sections. Tool names are shown in the status card; default-preset changes and optional host PowerShell linking are explicit actions and never happen on reload.

The prebuilt worker shipped in this release is Windows x64. Upstream attribution and the MIT license are retained in `LICENSE`, `NOTICE` and `docs/PROVENANCE.md`. This fork is independent and not endorsed by upstream maintainers.
