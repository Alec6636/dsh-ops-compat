<p align="center">
  <img src="docs/assets/icon.png" alt="dsh-ops-compat icon" width="112" height="112">
</p>

<h1 align="center">dsh-ops-compat</h1>

<p align="center">
  <strong>English</strong> · <a href="README.md">简体中文</a> · <a href="README.zh-HK.md">繁體中文（香港）</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-ops-compat"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-ops-compat?style=flat-square"></a>
  <a href="https://www.npmjs.com/package/dsh-ops-compat"><img alt="npm downloads" src="https://img.shields.io/npm/dm/dsh-ops-compat?style=flat-square"></a>
  <a href="https://opensource.org/licenses/MIT"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-blue?style=flat-square"></a>
</p>

> **A community compatibility fork of [T-Auto/dsh-ops](https://github.com/T-Auto/dsh-ops), currently at `0.7.1`.**
>
> `dsh-ops-compat` is an independent project, not affiliated with or endorsed by the upstream
> maintainers. It is published under a different package name and can be installed alongside the
> upstream plugin. The fork keeps the same kernel and adds host-version compatibility, an original
> package identity, Hong Kong Traditional Chinese UI copy and refreshed documentation.
>
> Starting with `0.7.1`, the plugin card, settings, CLI help and runtime messages identify the package as
> `dsh-ops-compat`. The upstream name remains only in the license, provenance notes, historical changelog,
> and internal compatibility keys required to load existing configurations.

## What it does

`dsh-ops-compat` gives DSH a token-efficient tool layer without rewriting the host tool registry:

- **Native file tools** (`ops_*`) provide 15 file/document tools and return compact, line-numbered text that models can read directly.
- **Typed PTC tools** expose the same kernel as strict data contracts for code running in PTC.
- **Optional Bash** (`ops_bash`) is published per preset and can be disabled without affecting file tools.
- **Document readers** cover bounded CSV/TSV tables, DOCX main-body paragraphs and a restricted PDF
  text layer. Binary DOC, OCR, general PDF rendering, web search and HTML crawling are not included.
- **Preset-aware configuration** covers Minimal, Standard, PTC, OPS PTC and Cordis, plus explicitly
  listed custom presets. Turning a feature off never widens permissions.

Native file tools are available on Windows, Linux and macOS source paths. The prebuilt worker in
this npm release is `runtime/win32-x64/dsh-ops-worker.exe`; the verified platform for this release
is Windows x64. See [docs/macos.md](docs/macos.md) for upstream's macOS notes.

## DSH compatibility

| Host DSH version | Status |
| --- | --- |
| `0.2.2` through `0.3.0`, including `0.3.0-rc.5` | Declared peer range: `>=0.2.2-0 <0.2.3-0 || >=0.2.3-0 <0.3.0-0 || >=0.3.0-0 <0.3.1-0` |
| `0.2.2-rc.1` (older Windows x64 headless host) | Verified by the release host smoke check |
| `0.3.0-rc.3` (newer Windows x64 headless host) | Verified by the release host smoke check |
| `0.3.0-rc.5` | Accepted by the peer range; it was not separately live-tested because no public package was available at release time |
| `0.3.1` and newer | Not declared; install only after checking the host API |

A semver range is not proof that every host build and every deployment (headless, desktop, Web,
TUI) behaves identically. `0.2.2` is the lowest declared host; servers without a composed preset
registry fall back to the Standard compatibility path. Version differences and the exact tested
matrix are recorded in [docs/CHANGELOG.md](docs/CHANGELOG.md).

Current hosts can select **繁體中文（香港） (`zh-HK`)** in DSH's language settings. The plugin adds the
language entry and its own complete Traditional Chinese dictionary; its settings page and plugin
detail use Hong Kong wording and the `zh` fallback for any host-owned text. Older hosts without the
`addLanguage` API keep the original English and Simplified Chinese registration and continue to work.

## Install

### From the DSH plugin manager

Search for the npm package **`dsh-ops-compat`** in the plugin manager, install it and enable the
`dsh-ops-compat` row. No upstream `dsh-ops` package is required.

### With the DSH CLI

Use the CLI bundled with your DSH application. For the desktop product, use its bundled CLI rather
than a separate global installation:

```console
dsh plugin --profile web add dsh-ops-compat
dsh plugin --profile dsh-tui add dsh-ops-compat
"<desktop installation>\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add dsh-ops-compat
```

Replace the profile name with your own non-reserved profile when needed. To install a local build,
run `npm pack` and pass the absolute path of the resulting `.tgz` to `dsh plugin ... add`. Installing
an unbuilt Git checkout or `git+https` URL is not a supported channel because it lacks the built
`lib/` and staged worker runtime.

After installation, reload the app when prompted; restart it if the old plugin code was already
loaded. To remove it, use `dsh plugin --profile <profile> remove dsh-ops-compat`.

## Configure

The bundle contributes one row named `dsh-ops-compat`. Open its row page under **Plugins**:

- **Bundle switches** gate Bash, host PowerShell hiding, official-tool replacement and dynamic tool
  loading for every preset without erasing a preset's own saved choice.
- **Preset sections** independently control resident OPS tools, dynamic loading, Bash and file
  capabilities. Minimal keeps its terse prompt style and has no resident file baseline.
- **OPS PTC** adds a PTC preset registered by the plugin. Its disclosure tier can start on-demand
  (resident tools plus a loader) or publish the full permitted declaration immediately.
- **Bash executor** selects the packaged Niubash payload by default, or an explicit Git Bash/MSYS
  path saved as `bashPath`. The runtime card can install and remove the managed Niubash copy under
  `DSH_HOME`; removing it requires stopped Bash jobs first.
- **Default preset** is never forced. The status card has one explicit action that makes OPS (PTC)
  the default for new sessions; remounting or restarting the plugin does not change your default.
- **PowerShell stays host-managed.** Host hiding is optional. Installing or linking
  `dsh-win-pwsh7` is a separate opt-in action on the status card.
- **Tool catalog organizer** can draft tool names and routing descriptions with your configured
  model. Sending candidates consumes model quota; saving changes uses no additional quota.

Detailed configuration keys are documented in [docs/configuration-reference.md](docs/configuration-reference.md)
and preset behavior in [docs/presets.md](docs/presets.md). Activity capture and the TUI link are off
by default.

## PTC and native projection

Native mode and PTC are separate projections of the same Rust kernel. Native mode publishes compact
text for the model; PTC publishes typed data for sandboxed code. The PTC SDK catalogue exposes 18
APIs across file/document tools, batch execution, result references and the loader. Only configured
resident or explicitly selected APIs are visible.

The plugin publishes tools through its own scoped registry and does not replace shared host logic.
Permissions, paths and cancellation are checked per call. Windows restricted Bash keeps the
documented partial-enforcement boundaries; review [docs/troubleshooting.md](docs/troubleshooting.md)
before relying on it in a confined profile. Architecture notes live in
[docs/internal-architecture.md](docs/internal-architecture.md) and
[docs/native-kernel.md](docs/native-kernel.md).

## Build and verify from source

Requirements: Node.js 22 or newer, npm, and Rust with the pinned toolchain for the native worker.
Run commands from the repository root in PowerShell or a shell that resolves the Windows Node
installation correctly.

```console
npm ci --ignore-scripts
npm run build                 # src/ -> lib/, bundles the browser half
npm run typecheck
node test/run.mjs locale-zh-hk
node test/run.mjs settings-client
npm run verify                # build + manifest validation + full suite
```

Build and stage the native worker when working on the Rust kernel:

```console
npm run build:ptc             # build + stage native/target output into runtime/<platform>
cargo test --workspace --locked --manifest-path native/Cargo.toml
```

Packaging runs `bin/prepack.mjs`, which rebuilds the host half and checks the staged Niubash payload.
`npm pack` produces the publishable tarball. The repository's internal developer notes under
`docs/` are inherited upstream references and are not required to install or operate the plugin.

## Provenance, license and disclaimer

This project is a modified fork distributed under the **MIT License**. Upstream authorship, notices
and source history are retained in [LICENSE](LICENSE), [NOTICE](NOTICE), [docs/PROVENANCE.md](docs/PROVENANCE.md),
`licenses/` and [docs/CHANGELOG.md](docs/CHANGELOG.md). Upstream documentation that still mentions
`dsh-ops` is historical technical reference; for this fork the package, plugin row and CLI binary
name is **`dsh-ops-compat`**.

The plugin executes local file operations and optional shell commands with the permissions of the
configured DSH profile. It is not a security boundary by itself. Review actions in preview cards,
keep host sandboxing enabled, and do not install builds from untrusted sources. The software is
provided under the MIT warranty disclaimer; use it at your own risk.

Questions and bug reports for this fork: [Alec6636/dsh-ops-compat issues](https://github.com/Alec6636/dsh-ops-compat/issues).
