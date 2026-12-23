<p align="center">
  <img src="docs/assets/icon.png" alt="dsh-ops-compat 图标" width="112" height="112">
</p>

<h1 align="center">dsh-ops-compat</h1>

<p align="center">
  <a href="README.en.md">English</a> · <strong>简体中文</strong> · <a href="README.zh-HK.md">繁體中文（香港）</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-ops-compat"><img alt="npm 版本" src="https://img.shields.io/npm/v/dsh-ops-compat?style=flat-square"></a>
  <a href="https://www.npmjs.com/package/dsh-ops-compat"><img alt="npm 下载量" src="https://img.shields.io/npm/dm/dsh-ops-compat?style=flat-square"></a>
  <a href="https://opensource.org/licenses/MIT"><img alt="MIT 许可证" src="https://img.shields.io/badge/license-MIT-blue?style=flat-square"></a>
</p>

> **本项目是 [T-Auto/dsh-ops](https://github.com/T-Auto/dsh-ops) 的社区兼容分支，当前版本 `0.7.2`。**
>
> `dsh-ops-compat` 是独立项目，与上游维护者无从属关系，也未获其背书。它以不同的 npm 包名
> 发布，可与上游插件并存安装。本分支保留同一内核，增加了宿主版本兼容、原创包品牌标识、
> 香港繁体中文界面文案与重新整理的文档。
>
> `0.7.1` 起，插件卡片、设置页、CLI 帮助和运行提示统一显示 `dsh-ops-compat`；上游名称只保留在
> 许可证、出处说明、历史更新记录，以及保证旧配置可加载所需的内部兼容键中。

## 功能概览

`dsh-ops-compat` 为 DSH 提供省 token 的工具层，不重写宿主共享工具注册表：

- **原生文件工具（`ops_*`）**：提供 15 个文件/文档工具，返回紧凑、带行号的文本，供模型直接阅读。
- **强类型 PTC 工具**：把同一内核投影为严格数据契约，供 PTC 沙箱代码调用。
- **可选 Bash（`ops_bash`）**：按预设发布，关闭它不影响文件工具。
- **文档读取**：支持有界的 CSV/TSV 表格、DOCX 正文段落与受限的 PDF 文本层；不包含二进制 DOC、OCR、通用 PDF 渲染、网页搜索或 HTML 抓取。
- **按预设生效的配置**：覆盖 Minimal、Standard、PTC、OPS PTC、Cordis 及显式列出的自定义预设。关闭功能不会放宽权限。

原生文件工具的源码支持 Windows、Linux 与 macOS；本次 npm 发布包实际只包含
`runtime/win32-x64/dsh-ops-worker.exe`，本版本已实机验证的平台是 **Windows x64**。macOS 相关说明见
[docs/macos.md](docs/macos.md)（上游资料）。

## 支持的 DSH 版本

| DSH 宿主版本 | 状态 |
| --- | --- |
| `0.2.2` 至 `0.3.0`，含 `0.3.0-rc.5` | 声明的对等依赖范围：`>=0.2.2-0 <0.2.3-0 || >=0.2.3-0 <0.3.0-0 || >=0.3.0-0 <0.3.1-0` |
| `0.2.2-rc.1`（旧版 Windows x64 无头宿主） | 本次发布宿主冒烟验证通过 |
| `0.3.0-rc.3`（较新 Windows x64 无头宿主） | 本次发布宿主冒烟验证通过 |
| `0.3.0-rc.5` | 在对等依赖范围内；发布时公共 npm 尚未提供该包，故未单独实机验证 |
| `0.3.1` 及更新版本 | 尚未声明；如要安装，请先核对宿主 API |

semver 版本范围不等于对每个宿主构建、每种部署形态（桌面、Web、TUI、无头）的逐项保证。
`0.2.2` 是最低声明版本；如果旧宿主没有已组合的预设注册表，会走 Standard 兼容回退路径。
不同版本的差异与精确测试矩阵记录在 [docs/CHANGELOG.md](docs/CHANGELOG.md)。

当前宿主可在 DSH 语言设置中选择 **繁體中文（香港）（`zh-HK`）**。插件会注册该语言项与完整的
繁体中文专有字典，并为其设置页、插件详情提供香港用語；宿主自有文案则由 `zh` 回退补全。
不支持 `addLanguage` 的旧宿主仍保留原有的 English 与简体中文注册，可继续正常使用。

## 安装

### 从 DSH 插件管理器安装

在插件管理器中搜索 npm 包 **`dsh-ops-compat`**，安装并启用 `dsh-ops-compat` 这一行即可，无需另装上游
`dsh-ops`。

### 用 DSH CLI 安装

请使用目标 DSH 应用自带的 CLI；桌面产品请使用其随附的 CLI，而不是另装的全局版本：

```console
dsh plugin --profile web add dsh-ops-compat
dsh plugin --profile dsh-tui add dsh-ops-compat
"<desktop installation>\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add dsh-ops-compat
```

把 `web`、`dsh-tui` 换成自己的非保留 profile 名称即可。若安装本地构建，先执行 `npm pack`，再把生成
`.tgz` 的绝对路径交给 `dsh plugin ... add`。直接通过 Git 检出目录或 `git+https` URL 安装不受支持，因为
这类来源缺少已构建的 `lib/` 与暂存好的 worker 运行时。

安装后按提示重载页面；若旧插件代码已加载，则需重启应用。卸载命令：
`dsh plugin --profile <profile> remove dsh-ops-compat`。

## 配置要点

本组合只贡献一行 `dsh-ops-compat`。在 **插件** 页面打开它的详情：

- **组合总开关**：统一控制 Bash、隐藏宿主 PowerShell、替换官方工具与动态工具加载，不擦除各预设自己保存的选择。
- **预设分区**：分别控制常驻 OPS 工具、按需加载、Bash 与文件能力。Minimal 保持简洁提示风格，不设常驻文件工具。
- **OPS PTC**：注册本插件提供的 PTC 预设；披露档位可选按需（常驻工具加加载器）或立即发布完整声明清单。
- **Bash 执行器**：默认使用随包 Niubash 载荷，也可填写明确的 Git Bash/MSYS 路径并保存为 `bashPath`。运行时卡片可在 `DSH_HOME` 下安装或移除受管的 Niubash 副本；移除前必须先停止所有 Bash 作业。
- **默认预设不会被强改**：状态卡片提供一个明确操作，把 OPS (PTC) 设为新会话默认预设；重挂载或重启插件不会改你的默认项。
- **PowerShell 由宿主管理**：隐藏宿主工具是可选项；安装或链接 `dsh-win-pwsh7` 是状态卡片上的另一个显式操作。
- **工具目录整理**：可用已配置的模型起草工具名与路由描述；发送候选会消耗模型额度，保存修改不再消耗额度。

完整配置键见 [配置参考](docs/configuration-reference.md)，预设行为见 [预设说明](docs/presets.md)。
活动记录与 TUI 链接默认关闭。

## PTC 与原生投影

原生模式与 PTC 是同一 Rust 内核的两个独立投影：原生模式发布供模型阅读的紧凑文本；PTC 面向在沙箱中运行的代码发布类型化数据。PTC SDK 目录提供 18 个 API，涵盖文件/文档工具、批处理、结果引用与加载器；只有已配置常驻或被显式选择的 API 才可见。

插件只通过自己的作用域工具注册表发布工具，不替换宿主共享逻辑。权限、路径与取消均在每次调用时检查。Windows 受限 Bash 存在已记录的部分执行边界，在受限配置中依赖它之前请阅读 [故障排查](docs/troubleshooting.md)。架构见 [内部架构](docs/internal-architecture.md) 与 [原生内核](docs/native-kernel.md)。

## 从源码构建与验证

需要 Node.js 22 或更新版本、npm，以及能按锁定工具链编译原生 worker 的 Rust。请在仓库根目录用
PowerShell 或能正确找到 Windows Node 的 shell 执行：

```console
npm ci --ignore-scripts
npm run build                 # src/ -> lib/，并打包浏览器半边
npm run typecheck
node test/run.mjs locale-zh-hk
node test/run.mjs settings-client
npm run verify                # 构建 + 清单校验 + 全量测试
```

修改 Rust 内核时，构建并暂存原生 worker：

```console
npm run build:ptc             # 编译 native/，暂存到 runtime/<platform>
cargo test --workspace --locked --manifest-path native/Cargo.toml
```

打包时会运行 `bin/prepack.mjs`：它会重建宿主半边并检查暂存的 Niubash 载荷；`npm pack` 生成的压缩包即可发布。仓库 `docs/` 中保留的上游内部研发记录是历史参考，安装和使用插件并不需要阅读它们。

## 来源、许可证与免责声明

本项目是依据 **MIT License** 发布的修改版分支。上游署名、声明与源码历史保留在
[LICENSE](LICENSE)、[NOTICE](NOTICE)、[docs/PROVENANCE.md](docs/PROVENANCE.md)、`licenses/` 与
[docs/CHANGELOG.md](docs/CHANGELOG.md)。仍提及 `dsh-ops` 的上游文档仅作历史技术参考；本分支的 npm 包名、
插件行名与 CLI 可执行名均为 **`dsh-ops-compat`**。

本插件以所配置 DSH profile 的权限执行本地文件操作及可选 shell 命令，本身不是安全边界。请核对预览卡片、
保持宿主沙箱开启，不要安装来源不可信的构建。软件按 MIT 许可的免责条款提供，使用风险自负。

本分支的问题与反馈：[Alec6636/dsh-ops-compat issues](https://github.com/Alec6636/dsh-ops-compat/issues)。
