<p align="center">
  <img src="docs/assets/icon.png" alt="dsh-ops-compat 圖示" width="112" height="112">
</p>

<h1 align="center">dsh-ops-compat</h1>

<p align="center">
  <a href="README.en.md">English</a> · <a href="README.md">简体中文</a> · <strong>繁體中文（香港）</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-ops-compat"><img alt="npm 版本" src="https://img.shields.io/npm/v/dsh-ops-compat?style=flat-square"></a>
  <a href="https://www.npmjs.com/package/dsh-ops-compat"><img alt="npm 下載次數" src="https://img.shields.io/npm/dm/dsh-ops-compat?style=flat-square"></a>
  <a href="https://opensource.org/licenses/MIT"><img alt="MIT 授權" src="https://img.shields.io/badge/license-MIT-blue?style=flat-square"></a>
</p>

> **本專案是 [T-Auto/dsh-ops](https://github.com/T-Auto/dsh-ops) 的社群相容分支，目前版本為 `0.7.1`。**
>
> `dsh-ops-compat` 是獨立專案，與上游維護者沒有從屬關係，亦未獲其背書。它使用另一個 npm 套件名稱
> 發佈，可與上游外掛同時安裝。本分支沿用同一核心，加入宿主版本相容、原創套件品牌識別、
> 香港繁體中文介面文案，以及重新整理的說明文件。
>
> 由 `0.7.1` 起，外掛卡片、設定頁、CLI 說明及執行提示統一顯示 `dsh-ops-compat`；上游名稱只保留在
> 授權條款、出處說明、歷史更新記錄，以及確保舊設定可載入所需的內部相容鍵中。

## 功能概覽

`dsh-ops-compat` 為 DSH 提供節省 token 的工具層，不會改寫宿主共用的工具註冊表：

- **原生檔案工具（`ops_*`）**：傳回精簡、附行號的文字，讓模型直接閱讀。
- **強型別 PTC 工具**：把同一核心投射成嚴謹的資料契約，供 PTC 沙盒程式碼呼叫。
- **可選 Bash（`ops_bash`）**：按預設集發佈，停用它不影響檔案工具。
- **文件讀取**：支援有大小上限的 CSV/TSV 表格、DOCX 正文段落，以及受限制的 PDF 文字層；不包括二進位 DOC、OCR、一般 PDF 渲染、網頁搜尋或 HTML 擷取。
- **按預設集生效的設定**：涵蓋 Minimal、Standard、PTC、OPS PTC、Cordis 及明確列出的自訂預設集。停用功能不會放寬權限。

原生檔案工具的原始碼支援 Windows、Linux 與 macOS；今次 npm 發佈套件實際上只包含
`runtime/win32-x64/dsh-ops-worker.exe`，本版本已實機驗證的平台是 **Windows x64**。macOS 相關資料見
[docs/macos.md](docs/macos.md)（上游內容）。

## 支援的 DSH 版本

| DSH 宿主版本 | 狀態 |
| --- | --- |
| `0.2.2` 至 `0.3.0`，包括 `0.3.0-rc.5` | 對等相依範圍宣告為：`>=0.2.2-0 <0.2.3-0 || >=0.2.3-0 <0.3.0-0 || >=0.3.0-0 <0.3.1-0` |
| `0.2.2-rc.1`（舊版 Windows x64 無頭宿主） | 今次發佈宿主快速驗證通過 |
| `0.3.0-rc.3`（較新 Windows x64 無頭宿主） | 今次發佈宿主快速驗證通過 |
| `0.3.0-rc.5` | 在對等相依範圍內；發佈時公共 npm 尚未提供該套件，故未另行實機驗證 |
| `0.3.1` 或更新版本 | 暫未宣告；安裝前請先核對宿主 API |

semver 範圍不等於對每個宿主組建、每種部署方式（桌面、Web、TUI、無頭）的逐一保證。
`0.2.2` 是最低宣告版本；舊宿主若沒有已組合的預設集註冊表，會改行 Standard 相容後備路徑。
版本差異與實際測試矩陣記錄在 [docs/CHANGELOG.md](docs/CHANGELOG.md)。

現行宿主可在 DSH 語言設定選擇 **繁體中文（香港）（`zh-HK`）**。外掛會註冊語言選項及完整的繁體中文
專用字典，並為設定頁、外掛詳情提供香港用語；宿主本身的介面文字由 `zh` 後備補足。不支援
`addLanguage` 的舊宿主仍保留原有 English 與简体中文註冊，可繼續正常運作。

## 安裝

### 從 DSH 外掛管理員安裝

在外掛管理員搜尋 npm 套件 **`dsh-ops-compat`**，安裝並啟用 `dsh-ops-compat` 這一行即可，毋須另裝上游
`dsh-ops`。

### 使用 DSH CLI 安裝

請使用目標 DSH 應用程式附帶的 CLI；桌面產品請用其隨附版本，而不是另外安裝的全域版本：

```console
dsh plugin --profile web add dsh-ops-compat
dsh plugin --profile dsh-tui add dsh-ops-compat
"<desktop installation>\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add dsh-ops-compat
```

把 `web`、`dsh-tui` 換成自己的非保留 profile 名稱即可。若安裝本機建置，先執行 `npm pack`，再把產生
`.tgz` 的絕對路徑交給 `dsh plugin ... add`。直接從 Git 檢出目錄或 `git+https` URL 安裝並不支援，因這類
來源缺少已建置的 `lib/` 與已備妥的 worker 執行環境。

安裝後按提示重新載入頁面；若舊外掛程式碼已載入，則須重啟應用程式。移除指令：
`dsh plugin --profile <profile> remove dsh-ops-compat`。

## 設定重點

本組合只提供一行 `dsh-ops-compat`。在 **外掛** 頁面開啟它的詳情：

- **組合總開關**：統一控制 Bash、隱藏宿主 PowerShell、替換官方工具與動態工具載入，不會抹去各預設集自行儲存的選擇。
- **預設集分區**：分別控制常駐 OPS 工具、按需載入、Bash 與檔案能力。Minimal 維持簡潔提示風格，不設常駐檔案工具。
- **OPS PTC**：註冊本外掛提供的 PTC 預設集；披露級別可選按需（常駐工具加載入器）或即時發佈完整聲明清單。
- **Bash 執行器**：預設使用隨套件附上的 Niubash 負載，亦可填寫明確的 Git Bash/MSYS 路徑並存為 `bashPath`。執行時資訊卡可在 `DSH_HOME` 下安裝或移除受管理的 Niubash 副本；移除前必須先停止所有 Bash 工作。
- **預設集不會被強行更改**：狀態卡提供一個明確操作，把 OPS (PTC) 設為新工作階段的預設集；重新掛載或重啟外掛不會更改你的預設選擇。
- **PowerShell 由宿主管理**：隱藏宿主工具屬可選項；安裝或連結 `dsh-win-pwsh7` 是狀態卡上另一個明確操作。
- **工具目錄整理**：可用已設定的模型草擬工具名稱與路由描述；傳送候選會耗用模型額度，儲存修改則不再耗用額度。

完整設定鍵見 [設定參考](docs/configuration-reference.md)，預設集行為見 [預設集說明](docs/presets.md)。
活動記錄與 TUI 連結預設為關閉。

## PTC 與原生投影

原生模式與 PTC 是同一 Rust 核心的兩個獨立投影：原生模式傳回供模型閱讀的精簡文字；PTC 面向在沙盒中執行的程式碼，傳回型別化資料。PTC SDK 目錄提供 18 個 API，涵蓋檔案／文件工具、批次處理、結果參照與載入器；只有已設定為常駐或被明確選用的 API 才可見。

外掛只透過自己的作用範圍工具註冊表提供工具，不替換宿主共用邏輯。權限、路徑與取消均在每次呼叫時檢查。Windows 受限制 Bash 有已記錄的部分執行界限，在受限設定中依賴它之前請閱讀 [疑難排解](docs/troubleshooting.md)。架構資料見 [內部架構](docs/internal-architecture.md) 與 [原生核心](docs/native-kernel.md)。

## 從原始碼建置與驗證

需要 Node.js 22 或更新版本、npm，以及能按鎖定工具鏈編譯原生 worker 的 Rust。請在儲存庫根目錄以
PowerShell 或能正確找到 Windows Node 的 shell 執行：

```console
npm ci --ignore-scripts
npm run build                 # src/ -> lib/，並打包瀏覽器部分
npm run typecheck
node test/run.mjs locale-zh-hk
node test/run.mjs settings-client
npm run verify                # 建置 + 清單驗證 + 全套測試
```

修改 Rust 核心時，建置並備妥原生 worker：

```console
npm run build:ptc             # 編譯 native/，暫存到 runtime/<platform>
cargo test --workspace --locked --manifest-path native/Cargo.toml
```

打包時會執行 `bin/prepack.mjs`：它會重建宿主部分並檢查暫存的 Niubash 負載；`npm pack` 產生的壓縮檔即可發佈。儲存庫 `docs/` 內保留的上游內部研發記錄屬歷史參考，安裝及使用外掛毋須閱讀。

## 來源、授權與免責聲明

本專案是依 **MIT License** 發佈的修改版分支。上游署名、聲明與原始碼歷史保留在
[LICENSE](LICENSE)、[NOTICE](NOTICE)、[docs/PROVENANCE.md](docs/PROVENANCE.md)、`licenses/` 與
[docs/CHANGELOG.md](docs/CHANGELOG.md)。仍提及 `dsh-ops` 的上游文件只作歷史技術參考；本分支的 npm 套件名稱、
外掛行名稱與 CLI 執行檔名稱均為 **`dsh-ops-compat`**。

本外掛以所設定 DSH profile 的權限執行本機檔案操作及可選 shell 指令，本身並非安全界限。請核對預覽卡、
保持宿主沙盒開啟，不要安裝來源不可信的建置。軟體依 MIT 授權的免責條款提供，使用風險自負。

本分支的問題與回報：[Alec6636/dsh-ops-compat issues](https://github.com/Alec6636/dsh-ops-compat/issues)。
