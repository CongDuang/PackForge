# 匠包（PackForge）产品需求文档（PRD）

| 字段 | 内容 |
|------|------|
| 产品中文名 | 匠包 |
| 产品英文名 | PackForge |
| 文档版本 | v1.30 |
| 状态 | 已确认技术栈，待开发 |
| 仓库 | `android-packing-tools` |
| 目标平台 | macOS、Windows |
| 作者 | PackForge 产品设计 |
| 最近更新 | 2026-12-04 |

## 修订记录

| 版本 | 日期 | 说明 |
|------|------|------|
| v1.30 | 2026-12-04 | 下拉列表按内容伸展，上限 24rem，超出才在末尾省略，宽度不跟触发器走 |
| v1.29 | 2026-12-04 | 模块、JDK、Build Type、Flavor 的菜单改为应用内列表，不再使用系统下拉 |
| v1.28 | 2026-12-04 | 关于里的 GitHub 只交给系统浏览器，应用窗口不加载该地址 |
| v1.27 | 2026-12-04 | JDK 路径列固定宽度，长路径按最多 3 行并从开头省略。关于里的 GitHub 改为一行链接 |
| v1.26 | 2026-12-04 | JDK 路径最多 3 行并从开头省略。关于增加 GitHub 链接。设置关闭改为图标 |
| v1.25 | 2026-12-04 | 侧栏只留工作台；设置改为底部入口弹窗，JDK 并入设置目录 |
| v1.24 | 2026-12-04 | 界面日期时间统一为 yyyy-MM-dd HH:mm:ss。产物修改时间展示到秒 |
| v1.23 | 2026-12-04 | 产物路径最多 3 行并从开头省略。最近项目卡片最多 4 列。清空日志时收起成功、失败、取消状态 |
| v1.22 | 2026-12-04 | 构建进行中隐藏「开始」，只保留红色「取消」 |
| v1.21 | 2026-12-04 | 最近项目卡片按可用宽度自动分列，整张可点，路径单行并优先保留末尾。卡片区不再单独滚动 |
| v1.20 | 2026-12-04 | 最近项目达到 5 条后改为可筛选的两列卡片。去掉置顶。编辑签名只留在最近项目上。产物「安装 / 在访达中显示」改为可点的按钮。日志展开箭头朝向与底部面板一致 |
| v1.19 | 2026-12-04 | 产物固定在工作台右侧。开始/取消固定在日志上方，提示改到日志标题行；构建中的遮罩盖住配置滚动区 |
| v1.18 | 2026-10-19 | 窗口最小 1080×680。设置里外观选择与变体超时输入按内容宽度排布，超时单位写在输入框后 |
| v1.17 | 2026-10-19 | 打开工程不展开产物，构建成功后才展开。JDK 列表名称、版本、路径不可选，路径可复制并提示 |
| v1.16 | 2026-10-19 | 设置页左侧目录随滚动高亮；工作台按工程记住上次 JDK，不改全局默认 |
| v1.15 | 2026-10-16 | 设置可手填 Gradle 用户目录；Windows 首次使用默认目录构建时询问是否自定义。清空日志或换工程时收起构建成功 |
| v1.14 | 2026-10-16 | 变体动态发现默认 30 秒超时，可在设置中修改；刷新时显示倒计时，可改用脚本解析 |
| v1.13 | 2026-10-16 | 从访达启动时用登录 shell 补读 GRADLE_USER_HOME，问到才传给 Gradle |
| v1.12 | 2026-10-15 | Gradle User Home 优先用环境变量 GRADLE_USER_HOME，未设置则用默认目录，不追加 -g |
| v1.11 | 2026-10-15 | 打包成功或失败弹出系统通知；点击通知打开客户端并展开产物 |
| v1.10 | 2026-10-09 | 当前界面与安装包名称改为「匠包」；英文名 PackForge 预留给后续国际化 |
| v1.9 | 2026-10-09 | APK 产物可安装到已授权设备；同包名签名冲突时确认后卸载再装 |
| v1.8 | 2026-10-08 | 打包前 `clean` 改为工作台勾选，偏好写入本地并记住；未勾选则不附加 clean |
| v1.7 | 2026-09-08 | 变体动态发现与打包共用 resolveBuildEnv（应用内 JDK/SDK），避免正式包误走静态回退 |
| v1.6 | 2026-09-08 | 产物分享仅保留「复制到文件夹」；不展示 output-metadata.json；开发者工具需特殊触发 |
| v1.5 | 2026-09-07 | 每次开始打包前先执行 Wrapper `clean`，再跑目标 assemble/bundle 任务 |
| v1.4 | 2026-09-07 | 签名与工程路径 1:1 绑定；去掉独立「签名管理」页，改在工作台首次配置并缓存 |
| v1.3 | 2026-09-07 | 包管理器统一为 pnpm（禁止默认 npm/yarn） |
| v1.2 | 2026-09-07 | 产物分享取消拖出；改为复制到文件夹 / 路径 / 文件剪贴板；开发任务见 `features/` |
| v1.1 | 2026-09-07 | 移除 JDK 在线下载/缓存能力；JDK 仅支持导入本机已安装路径 |
| v1.0 | 2026-09-07 | 首版：背景、技术栈锁定、完整功能与验收标准 |

---

## 1. 文档信息与范围

本文档定义 **匠包（PackForge）** 的产品目标、技术栈、功能需求、交互规则、数据模型、安全边界与里程碑。实现时以本文为准；超出「非目标」的能力不得挤入 MVP。

**开发任务拆分：** 从脚手架到可安装发布的顺序任务见仓库 [features/README.md](../features/README.md)（F01–F14）。会话中提及「开始执行 Fxx」即执行对应任务。

**一句话定位：** 面向 Android 工程师的**本地 Gradle 打包工作台**——指定工程后，用项目自带 `gradlew` / `gradlew.bat` 打 APK / AAB，不经过 Android Studio IDE，避免 IDE 层同步/上传签名与未知遥测。

---

## 2. 背景与问题

### 2.1 现状

在最新 Android Studio 中，通过 IDE 的「Generate Signed Bundle / APK」或相关向导打包时，用户感知到会**默认上传签名信息以及其他未知信息**。即便用户只想在本机完成一次 release/debug 构建，也会被 IDE 行为干扰。

已知可行绕过方式：在项目根目录（或 Android 子工程目录）使用 **Gradle Wrapper** 执行打包命令，例如：

```bash
./gradlew :app:bundleProdRelease
./gradlew :app:assembleDevDebug
```

配合 AGP 注入签名属性（见第 9 章），可在不打开 Android Studio 的情况下完成签名构建。

### 2.2 痛点

| 痛点 | 说明 |
|------|------|
| 隐私与可控性 | IDE 打包路径不可控，用户无法确认上传了什么 |
| 命令记忆成本 | `assemble` / `bundle`、flavor、buildType 组合繁琐易错 |
| JDK 切换 | 多项目要求不同 JDK，手动改 `JAVA_HOME` 易混 |
| 签名配置 | keystore 路径、密码、别名分散，易写进工程文件；多工程易选错 |
| 产物分发 | 打完后找 APK/AAB/`mapping.txt`，再复制到文件夹或 IM，步骤多 |

### 2.3 机会

做一个**纯本地、零遥测**的桌面工具：选项目 → 选 JDK / 变体 →（按工程绑定或带出签名）→ 一键 Gradle 打包 → 产物列表支持复制到文件夹。全程不依赖 Android Studio GUI。

---

## 3. 目标与非目标

### 3.1 目标（Goals）

1. 指定 Android 项目路径，自动识别 macOS / Windows 下应使用的 Wrapper 脚本。
2. 导入并管理本机已安装的多个 JDK，打包时可选 `JAVA_HOME`（不提供在线下载）。
3. 将签名配置（keystore、密码、别名）与工程路径绑定；打包时注入签名且**不修改**工程 `build.gradle`。无独立签名管理页。
4. 读取并展示 `buildType` / `productFlavor`（及维度组合），拼装 `assembleXxx` / `bundleXxx` 任务。
5. 打包结束后汇总产物（APK、AAB、`mapping.txt`），支持单选/多选**复制到文件夹**。**不做**从列表拖出到外部应用；**不提供**复制路径与系统文件剪贴板。
6. 同一套产品覆盖 macOS 与 Windows。
7. 品牌与视觉按「本地工坊 / 不上云」vibe 设计（见第 6 章）。

### 3.2 非目标（Non-Goals，MVP 不做）

- 不替代 Android Studio 做编码、调试、Layout 预览。
- 不自动上传 Google Play / 应用商店。
- 不内置完整 Android SDK 安装器（仅检测/引导配置 `ANDROID_HOME` 或 `sdk.dir`）。
- **不提供 JDK 在线下载、镜像分发或应用内缓存安装包**（用户自行安装后，在本应用中导入路径即可）。
- 不解析/执行非 Wrapper 的系统全局 `gradle` 作为默认路径。
- 不采集使用遥测、崩溃上报到第三方（可选本地日志文件除外）。
- 不做 CI 服务器、多机队列调度。
- 不支持 iOS / Flutter 非 Android 工程作为一等公民（若目录含 Android 子工程可手动指向）。

---

## 4. 用户与典型场景

### 4.1 目标用户

- Android 应用 / SDK 工程师，日常需要打 debug/release APK 或上架用 AAB。
- 对签名与构建隐私敏感、希望绕开 IDE 上传行为的开发者。
- 需要在 Mac / Windows 双机或双系统间使用同一工作流的同学。

### 4.2 用户故事

| ID | 故事 | 优先级 |
|----|------|--------|
| US-1 | 作为开发者，我选择项目后希望工具自动找到正确的 `gradlew`，这样我不用记平台差异 | P0 |
| US-2 | 作为开发者，我选择 JDK 17/21 再打包，这样不同项目不会互相污染环境 | P0 |
| US-3 | 作为开发者，我首次打开某工程时绑定签名，再次打开自动带出，且密码不写进工程文件 | P0 |
| US-4 | 作为开发者，我勾选 flavor=`Prod`、buildType=`Release`、产物类型=`AAB`，一键生成 `bundleProdRelease` | P0 |
| US-5 | 作为开发者，打包完成后我多选 APK + mapping，复制到共享盘发给同事 | P0 |
| US-6 | 作为开发者，我在多模块工程里选择正确的 `app` 模块再打包 | P0 |
| US-7 | 作为开发者，我把本机已安装的 JDK 17/21 导入列表并在打包前切换 | P0 |

### 4.3 典型场景流

```text
打开匠包 → 选择/最近打开项目 → 校验 Wrapper + SDK
  →（可选）刷新变体列表 → 选择模块 / Flavor / BuildType / APK|AAB
  → 选择 JDK → 绑定或自动带出本工程签名 → 开始打包 → 实时看日志
  → 成功 → 产物面板勾选 → 复制到文件夹
```

---

## 5. 技术栈与架构

### 5.1 技术栈决策（已锁定）

| 层 | 选型 | 用途 |
|----|------|------|
| 桌面壳 | **Electron 33** | 无沙箱限制地选目录、拉起 Gradle、复制产物到目标文件夹 |
| 包管理 | **pnpm** | 项目唯一包管理器；禁止默认使用 npm / yarn |
| 渲染层 | **React 19 + TypeScript 5 + Vite** | 打包工作台 UI |
| 样式 | **Tailwind CSS 4** | 「本地工坊 / 深色专业工具」风格 |
| 状态 | **Zustand** | 项目、JDK、签名、打包任务、产物多选 |
| 配置存储 | **electron-store** | 非敏感配置（路径、最近项目、JDK 列表元数据等） |
| 密钥存储 | **keytar** | 签名密码写入 macOS Keychain / Windows Credential Manager |
| 子进程 | Node `child_process.spawn` | 流式输出 Gradle stdout/stderr |
| 安装包 | **electron-builder** | macOS `dmg`/`zip`（arm64 + x64）、Windows `nsis` |
| 签名注入 | AGP `-Pandroid.injected.signing.*` | 不改项目构建脚本 |

#### 5.1.1 明确不选的方案

| 方案 | 否决理由 |
|------|----------|
| **Tauri 2** | 体积更小，但系统文件剪贴板与桌面工程生态成熟度不如 Electron；MVP 优先交付速度与资料完整度 |
| **Compose Multiplatform** | 产品需管理用户 JDK，再捆绑 JRE 别扭；文件剪贴板与长日志终端体验弱于 Electron |
| **Flutter Desktop** | 长日志流式终端、文件剪贴板的桌面端生态弱于 Electron |

### 5.2 进程架构

```text
┌─────────────────────────────────────────────────────────┐
│  Renderer (React)                                        │
│  - 项目 / 变体 / JDK / 签名 / 产物 UI                     │
│  - Zustand 状态                                          │
│  - 订阅构建日志流、触发复制到文件夹/剪贴板                  │
└──────────────────────▲──────────────────────────────────┘
                       │ contextBridge IPC（preload）
┌──────────────────────┴──────────────────────────────────┐
│  Main (Electron Node)                                    │
│  - 目录选择对话框、文件系统扫描                             │
│  - spawn gradlew / gradlew.bat                           │
│  - JAVA_HOME / ANDROID_HOME 环境组装                      │
│  - electron-store + keytar                               │
│  - 剪贴板写文件、复制到目标目录                             │
│  - 本机 JDK 路径校验与登记                                 │
└─────────────────────────────────────────────────────────┘
```

### 5.3 打包数据流

```mermaid
flowchart LR
  UI[渲染进程配置] --> IPC[IPC 提交 BuildRequest]
  IPC --> Env[组装 JAVA_HOME 与 SDK]
  Env --> Sign[注入 signing -P 参数]
  Sign --> Gradlew[spawn gradlew 任务]
  Gradlew --> Log[流式日志回传 UI]
  Gradlew --> Scan[扫描 build/outputs]
  Scan --> Artifacts[产物列表]
  Artifacts --> Share[复制到文件夹]
```

### 5.4 推荐仓库结构（实现阶段参考）

```text
android-packing-tools/
  docs/PRD.md
  package.json
  electron/
    main.ts
    preload.ts
    services/       # project, gradle, jdk, signing, artifacts, clipboard
  src/              # React 渲染层
    pages/
    components/
    stores/
  resources/        # 图标、品牌资源
```

---

## 6. 品牌与视觉

### 6.1 命名

| 用途 | 文案 |
|------|------|
| 产品全称 | 匠包（当前界面语言） |
| 窗口标题 | 匠包 — 本地 Android 打包工作台 |
| 窗口最小尺寸 | 1080×680，避免缩得过小后工作台和设置排不下 |
| 简短口号 | 本地锻造，不上云 |
| 安装包名 | 匠包 |
| 英文名 | PackForge（预留给后续国际化，当前界面不展示） |

命名寓意：像工匠在本地工坊锻造安装包（APK/AAB），强调**手工可控、密封本地**，而非云端流水线。

### 6.2 图标与 vibe（由背景推断）

- **隐喻：** 密封包装箱（产物）+ 盾牌/锁（签名与隐私、不上云）。
- **气质：** 深色专业工具为品牌默认气质，支持**浅色 / 深色 / 跟随系统**；工坊金属质感，点缀 **Android 绿**（约 `#3DDC84`）作为成功/强调色。
- **避免：** 紫粉渐变、轻量消费级「可爱」插画、云朵/上传箭头作为主视觉。

### 6.3 色板（建议 CSS 变量）

深色（`data-theme="dark"`）：

| Token | 建议值 | 用途 |
|-------|--------|------|
| `--bg-base` | `#0F1419` | 主背景 |
| `--bg-panel` | `#1A2332` | 面板 |
| `--border` | `#2A3544` | 分割线 |
| `--text-primary` | `#E8EEF5` | 主文字 |
| `--text-muted` | `#8B9BB0` | 次要文字 |
| `--accent` | `#3DDC84` | 主操作、成功 |
| `--accent-dim` | `#2A9B5C` | hover |
| `--danger` | `#F07178` | 失败、危险 |
| `--warn` | `#E6B450` | 警告 |

浅色（`data-theme="light"`）使用高对比浅底深字，保留同一组 accent/danger/warn 语义；用户可在设置中切换或跟随系统。

### 6.4 文案语气

- 简洁、工程师向：打包按钮写「开始」，产物操作写「复制到文件夹」，不说「一键魔法上云」。
- 错误信息给出**可行动**下一步（缺 SDK → 引导填写路径；缺 Wrapper → 提示这不是 Gradle 工程）。
- 日志区保留原始 Gradle 输出；UI Toast 做人话摘要。

---

## 7. 信息架构与页面

### 7.1 主导航（侧栏）

1. **工作台**（默认，侧栏唯一主项）：项目 + 变体 + 本工程签名绑定 + 打包 + 日志 + 产物
2. **设置**入口固定在侧栏底部、折叠按钮上方。点击打开弹窗，不切换主页面。目录：外观、JDK、环境、关于。

### 7.2 工作台布局（桌面优先）

```text
┌──────────┬────────────────────────────┬─────────────────┐
│ 侧栏导航  │ 项目条 + 模块/变体/产物类型   │ 产物面板（固定）  │
│          │ JDK + 本工程签名绑定        │ 刷新 / 多选图标   │
│          │ （配置区可滚动）            │ 路径换行展示     │
│          ├────────────────────────────┴─────────────────┤
│          │ [开始；构建中改为红色取消]  clean  任务名       │
│          │ 构建日志标题行：状态 + 提示文案 + 复制/清空     │
│          │ 构建日志正文（可滚动、可搜索）                  │
└──────────┴──────────────────────────────────────────────┘
```

构建中的遮罩盖住左侧配置滚动区的可视范围，不跟着内容滚走。构建开始后「开始」隐藏，只显示红色「取消」；构建结束再回到「开始」。工作台提示（预检未通过、成功、失败、已打开等）放在构建日志标题同一行，不另占顶部卡片。模块、JDK、Build Type、Flavor 的菜单为应用内列表，不使用系统下拉。列表宽度随选项内容伸展，上限 24rem，超出才在末尾省略，不跟触发器等宽。

### 7.3 关键页面说明

| 页面 | 内容 |
|------|------|
| 工作台 | 选项目、刷新变体、配置任务、绑定/带出本工程签名、执行、看日志、处理产物 |
| 设置（弹窗） | 右上角为关闭图标。左侧目录（外观、JDK、环境、关于，滚动到对应区域时高亮）。JDK：导入本机、设默认、移除登记，路径最多 3 行并从开头省略。环境：Android SDK、Gradle 用户目录、变体发现超时、高级 Gradle 参数。关于含一行 GitHub 链接（点击用系统浏览器打开）与隐私声明 |

---

## 8. 功能需求（Functional Requirements）

每条含 **验收标准（AC）**。优先级：P0 = MVP 必须，P1 = 尽量，P2 = 可延后。

### FR-01 指定项目路径并识别 Wrapper（P0）

**描述：** 用户可通过系统目录选择器或粘贴路径指定 Android 工程根（或含 Wrapper 的 Android 子目录）。

**行为：**

1. 检测当前 OS：
   - macOS / Linux：期望存在可执行 `gradlew`；若不存在可执行位，尝试 `chmod +x gradlew`（失败则提示）。
   - Windows：期望存在 `gradlew.bat`。
2. 校验至少存在：`settings.gradle` 或 `settings.gradle.kts`，以及对应 Wrapper 脚本。
3. 维护「最近打开」列表（最多 20 条，按最近打开时间排序），支持移除。不足 5 条时用垂直列表并展示完整路径；达到 5 条后改为卡片，列数随项目区宽度增加（约 220px 一列，最多 4 列），并提供按名称或路径筛选。卡片展示项目名和完整路径，路径一行放不下时从开头省略、优先保留末尾，悬停可见全文。整张卡片点击即打开，编辑签名和移除不触发打开。卡片区不单独滚动，跟配置区一起滚。不提供置顶。编辑签名只放在最近项目条目上，不放在工程路径那一行。

**AC：**

- 在 Mac 上对标准 Android 工程选中根目录后，内部命令前缀为 `./gradlew`（经 spawn 绝对路径调用）。
- 在 Windows 上对同等工程使用 `gradlew.bat`。
- 缺少 Wrapper 时阻断打包并给出明确错误码 `E_NO_WRAPPER`。
- **禁止**默认调用 Android Studio 内置 Gradle 或系统全局 `gradle`。

### FR-02 多模块选择（P0）

**描述：** 解析 `settings.gradle(.kts)` 的 `include` 列表，供用户选择应用模块。

**行为：**

- 默认优先选名为 `app` 的模块；若无则选第一个，或提示用户手动选择。
- 任务名使用 `:<module>:assembleXxx` / `:<module>:bundleXxx` 形式。

**AC：**

- 多模块工程可选非 `app` 模块并成功触发对应任务（在环境就绪前提下）。
- `include` 解析失败时允许用户手动输入模块名。

### FR-03 读取 buildType / flavor 并组合任务（P0）

**描述：** 发现可用变体并拼装 Gradle 任务名。

**发现策略（优先级从高到低）：**

1. **动态（主路径）：** 使用与打包相同的 `resolveBuildEnv`（应用内登记 JDK + 设置中的 Android SDK）执行  
   `gradlew :<module>:tasks --all`  
   （可加 `--group=build` 等过滤，以实现时为准），解析输出中的 `assemble*` / `bundle*` 任务。
2. **静态（回退）：** 粗解析模块 `build.gradle` / `build.gradle.kts` 中的 `buildTypes`、`productFlavors`、`flavorDimensions`；组合名按 AGP 规则驼峰拼接。

**UI：**

- 产物类型：`APK`（assemble） / `AAB`（bundle）。
- Build Type：如下拉或从任务反推列表（如 `Debug`、`Release`）。
- Flavor：按维度展示；多维度时用户为每个维度选一个 flavor，再拼接（如 `Prod` + `Store` → `ProdStore`）。
- 实时预览将执行的任务名，例如 `:app:bundleProdRelease`。
- 动态发现超时默认 30 秒，可在设置中改为 5–300 秒。刷新进行中在按钮后显示剩余秒数。
- 「改用脚本」停掉当前 `gradlew tasks`，改为读取该模块的 `build.gradle` / `build.gradle.kts`。

**AC：**

- 能生成并执行等价于 `bundleProdRelease`、`assembleProdRelease`、`bundleDevDebug`、`assembleDevDebug` 的任务。
- 无 flavor 时任务为 `assembleRelease` / `bundleRelease` 等形式。
- 动态发现失败、超时或用户改用脚本时尝试静态回退，并在 UI 标注「回退解析，请核对」及原因摘要。用户主动改用脚本时摘要为「已取消动态发现」。
- 正式包从访达启动时，只要应用内已配置 JDK/SDK，动态发现应能与终端 `pnpm dev` 一样成功（不依赖 GUI 进程自带的 JAVA_HOME）。

### FR-04 JDK 导入与选择（P0）

**描述：** 维护本机已安装 JDK 的登记列表，打包时选用其一。**不提供**在线下载或应用内安装 JDK。

**添加方式：**

- **导入本机**（P0）：选择 JDK 根目录，校验存在 `bin/java`（Windows：`bin\java.exe`），读取 `java -version` 展示版本并写入登记列表。
- 可选辅助（P1，非下载）：扫描常见安装路径（如 `/Library/Java/JavaVirtualMachines`、`C:\Program Files\Java`、`C:\Program Files\Eclipse Adoptium`）供用户一键导入，仍仅登记路径。

**移除：** 从列表移除某项只删除应用内登记，**绝不删除**用户磁盘上的 JDK 文件。

**打包时：** 对子进程设置 `JAVA_HOME=<selected>`，并将 `<JAVA_HOME>/bin` 置于 `PATH` 前部。

**按工程记住：** 工作台改选 JDK 时，只写入当前工程路径，不修改全局默认。再次打开同一路径且该 JDK 仍在登记列表中时恢复；记录已失效则界面回退全局默认，且不立刻改写这条记录，直到用户再次选择。设置里 JDK 段的「设为默认」仍只改全局默认。

**AC：**

- 至少能导入两个不同 JDK 并在打包前切换，日志或环境回显显示所用 `JAVA_HOME`。
- 从列表移除后，本机原 JDK 目录仍在；应用内不可再选该项。
- UI 与文档中无「下载 JDK」「缓存安装包」入口。
- 未选 JDK 时：可回退系统默认，但需黄色警告；产品默认：**强制从已登记列表选择**。
- 工程 A 选用一个 JDK、工程 B 选用另一个后，来回打开各自恢复；设置里 JDK 段的全局默认不变。
- 记录指向已移除的登记时，打开该工程显示全局默认。

### FR-05 工程签名绑定与注入（P0）

**描述：** 签名配置与**工程路径** 1:1 绑定，在工作台内完成；**无独立签名管理页**。打包时经 AGP 注入，**不修改**工程内 Gradle 脚本、不把密码写入项目文件。

**绑定主键：** 规范化后的 `projectPath`（与 FR-01 校验得到的绝对路径一致）。一工程至多一条绑定。

**行为：**

1. **首次打开**某工程且尚无绑定时：在工作台填写签名字段并保存；或选择「不注入签名」并保存。
2. **再次打开**同路径：自动带出绑定（含「不注入」选择）；可改绑并覆盖缓存。
3. 改为不注入或清除绑定时：删除该绑定对应的钥匙串条目；keystore 文件仍留在磁盘。
4. 修改已有绑定的入口是最近打开条目上的「编辑签名」。工程路径行只展示 Wrapper 信息。

**绑定字段（注入时）：**

| 字段 | 必填 | 存储 |
|------|------|------|
| keystore 路径 | 是（注入时） | electron-store（按工程路径） |
| key alias | 是（注入时） | electron-store |
| store password | 是（注入时） | keytar |
| key password | 是（注入时） | keytar（默认可与 store 相同，UI 提供「相同」开关） |
| store type | 否 | electron-store（如 `PKCS12`） |
| inject | 是 | electron-store：`true` 注入 / `false` 不注入 |

**注入参数（AGP）：**

```text
-Pandroid.injected.signing.store.file=<abs-path>
-Pandroid.injected.signing.store.password=<pwd>
-Pandroid.injected.signing.key.alias=<alias>
-Pandroid.injected.signing.key.password=<pwd>
-Pandroid.injected.signing.store.type=<type>   # 可选
```

`inject=false` 或不存在绑定时 → 不附加上述参数。

**AC：**

- Release 打包可成功签名（目标工程接受 injected signing 的前提下）。
- 密码不以明文出现在 electron-store、项目目录、可复制的完整命令预览默认态（完整命令预览对密码打码为 `***`）。
- 工程 A 的绑定不会带出到工程 B；再次打开 A 自动恢复。
- 用户可选择「不使用签名注入」并按路径记住（例如已在工程配置 debug 签名的 debug 包）。
- UI 无独立「签名管理」导航页。

### FR-06 执行打包与日志（P0）

**描述：** 一键执行组装好的 Gradle 命令，实时显示日志，可取消。

**行为：**

- `cwd` 为项目 Wrapper 所在目录。
- 工作台提供「打包前 clean」勾选。勾选时与目标任务同一 Wrapper 调用：`gradlew clean <task> …`；未勾选则不附加 `clean`。勾选状态写入本地并在下次启动时恢复（默认勾选）。
- 合并环境：`JAVA_HOME`、`ANDROID_HOME`/`ANDROID_SDK_ROOT`（见 FR-08）、原有 `PATH`。
- Gradle User Home：设置里手填的路径优先。未填写时，进程环境里有非空 `GRADLE_USER_HOME` 就传给 Wrapper；没有则不设置该变量，也不往命令行追加 `--gradle-user-home` 或 `-g`，由 Gradle 使用默认目录（macOS `~/.gradle`，Windows `%USERPROFILE%\.gradle`）。macOS / Linux 从访达或应用菜单启动时，进程拿不到 shell 配置里的变量，启动时用登录 shell 询问一次 `GRADLE_USER_HOME`，问到就写入本进程环境。Windows 只用进程已有的用户环境变量。Windows 上第一次构建且仍走默认目录时先询问：自定义则打开设置并滚到 Gradle 用户目录，本次不构建；继续则完成本次构建。两种选择之后都不再询问。
- stdout/stderr 流式推送到 UI；支持清空、搜索、复制全部日志（已脱敏）。清空日志时，成功、失败、取消这三种构建状态和对应提示一起收起。构建进行中只清日志，状态仍为进行中。换成其他工程时只收起「构建成功」。其它提示（如已打开）保留在日志标题行。
- 取消：向进程树发送终止信号（Windows 需注意 `taskkill` / 杀进程树策略）。

**AC：**

- 长构建过程中 UI 不假死，日志持续追加。
- 取消后进程结束，状态变为「已取消」，不误报成功。
- 退出码非 0 时展示失败摘要 + 错误码 `E_BUILD_FAILED`。
- 勾选 clean 时，日志命令预览可见先执行 `clean`；未勾选时预览不含 `clean`。
- 构建成功或失败（用户取消不通知）弹出系统通知。正文为 `{rootProject.name} apk 打包成功` 或 `{rootProject.name} apk 打包失败`。`rootProject.name` 读工程 `settings.gradle(.kts)`；读不到时用工程目录名。
- 点击通知将窗口置于前台并切到工作台。产物面板固定在右侧。
- 设置中的 Gradle 用户目录非空时，诊断为「使用设置中的 GRADLE_USER_HOME」，并覆盖环境变量与登录 shell。
- Windows 首次默认目录构建会弹出询问；选自定义不调用 Wrapper，选继续才开始本次构建。

### FR-07 产物发现与复制分享（P0）

详见第 10 章。摘要需求：

- 列出 APK、AAB、`mapping.txt`（及可选元数据）。
- 单文件复制、多选复制到目标文件夹。
- 复制绝对路径到文本剪贴板。
- 写入系统**文件**剪贴板，便于粘贴到访达/资源管理器/部分 IM。
- **不做**从列表拖出到外部应用。

### FR-08 Android SDK 检测（P0）

**描述：** 解析 SDK 位置，供 Gradle 使用。

**顺序：**

1. 应用设置中用户指定的 SDK 路径。
2. 环境变量 `ANDROID_HOME` 或 `ANDROID_SDK_ROOT`。
3. 项目 `local.properties` 中的 `sdk.dir`。

**AC：**

- 三者皆无时禁止打包，错误码 `E_NO_SDK`，设置页可填写。
- 不自动改写用户 `local.properties`（MVP）；仅读取。

### FR-09 隐私与本地性声明（P0）

**描述：** 关于页明确：本应用不上传签名、不上传工程、无使用分析遥测。

**AC：** 关于页可见；MVP 默认**无出站网络请求**（无遥测、无 JDK/SDK 下载）。后续若增加显式联网功能，须单独产品决策并在关于页披露。

### FR-10 跨平台安装包（P0）

**AC：**

- macOS：提供 Apple Silicon 与 Intel 构建产物（可 universal 或分架构）。
- Windows：提供 NSIS 安装包（x64）。
- 安装后可完成 FR-01～FR-07 主路径。

---

## 9. 命令拼装规则与示例

### 9.1 任务名规则

设：

- `Module` = 用户选择的模块，如 `app`
- `FlavorPart` = 各 flavor 维度选项按 AGP 顺序拼接后的驼峰串；无 flavor 则为空
- `BuildType` = 如 `Release`、`Debug`（首字母大写，与 AGP 任务一致）
- `Kind` = `assemble`（APK）或 `bundle`（AAB）

则任务为：

```text
:<Module>:<Kind><FlavorPart><BuildType>
```

### 9.2 示例

| 用户选择 | 任务 |
|----------|------|
| app, 无 flavor, Release, AAB | `:app:bundleRelease` |
| app, 无 flavor, Debug, APK | `:app:assembleDebug` |
| app, Prod, Release, AAB | `:app:bundleProdRelease` |
| app, Prod, Release, APK | `:app:assembleProdRelease` |
| app, Dev, Debug, AAB | `:app:bundleDevDebug` |
| app, Dev + Free（多维度）, Release, APK | `:app:assembleDevFreeRelease` |

### 9.3 完整命令形态（逻辑）

```bash
# macOS（示意；实际用绝对路径 spawn，密码在 argv 中由主进程注入且日志打码）
./gradlew :app:bundleProdRelease \
  -Pandroid.injected.signing.store.file=/path/to/upload.jks \
  -Pandroid.injected.signing.store.password=*** \
  -Pandroid.injected.signing.key.alias=upload \
  -Pandroid.injected.signing.key.password=***
```

```bat
REM Windows
gradlew.bat :app:assembleProdRelease -Pandroid.injected.signing.store.file=C:\keys\upload.jks ...
```

### 9.4 附加参数（设置中可选，P1）

- `--stacktrace` / `--info` / `--warning-mode all`
- 自定义 extra args 文本框（高级用户）

---

## 10. 产物发现规则与复制 / 分享交互

### 10.1 扫描根路径

在模块目录下扫描（存在则收录）：

| 类型 | 典型路径模式 |
|------|----------------|
| APK | `build/outputs/apk/**/*.apk` |
| AAB | `build/outputs/bundle/**/*.aab` |
| Mapping | `build/outputs/mapping/**/mapping.txt` |
| Native symbols（可选，P1） | `build/outputs/native-debug-symbols/**` |

**不展示** `output-metadata.json`。仅展示**本次构建相关变体**优先；同时提供「显示该模块全部产物」开关。

产物面板固定在工作台右侧，打开工程即可看到，不再用悬浮按钮展开或收起。打开工程时扫描已有产物并列入该面板；构建成功后刷新列表。

### 10.2 产物列表字段

- 勾选框在条目左上角
- 文件名、类型标签（APK/AAB/Mapping）、文件大小、修改时间（`yyyy-MM-dd HH:mm:ss`）
- 完整路径最多 3 行；超出从开头省略，优先保留末尾。悬停可见全文

### 10.3 操作

| 操作 | 行为 |
|------|------|
| 在文件管理器中显示 | 条目上的普通按钮：macOS 为「在访达中显示」，Windows 为「在资源管理器中显示」；`shell.showItemInFolder`。与「安装」同一行，点击区域不小于普通按钮 |
| 复制文件到文件夹 | 选目标目录，将勾选文件 `copyFile` 过去；重名时追加时间戳 |
| 全选 / 反选 / 复制到文件夹 | 图标按钮，三种颜色区分：全选为强调色，反选为警告色，复制到文件夹为实心强调色 |
| 安装（仅 APK） | 用本机 SDK 的 `adb` 列出已授权设备并 `adb install -r`。可选安装前卸载同包名。若因签名不一致失败（`INSTALL_FAILED_UPDATE_INCOMPATIBLE`），再确认是否只卸载该包名后重装。不卸载其他包名的应用 |

**不做：** 复制路径到文本剪贴板、写入系统文件剪贴板、列表拖出。

### 10.4 AC

- 成功 `assemble` 后至少能看到对应 APK；成功 `bundle` 后至少能看到对应 AAB。
- minify 开启的 release 构建能看到 `mapping.txt`（若 Gradle 已输出）。
- 列表中不出现 `output-metadata.json`。
- 复制到文件夹必须可用。
- 多选 2 个以上文件复制到新文件夹后，目标目录文件齐全且校验大小一致。
- 仅 APK 行有「安装」。无设备时不能安装。签名冲突时选「否」不卸载；选「是」只卸载该包名再安装。未找到 adb 时给出明确错误。

---

## 11. 数据模型与本地存储

### 11.1 概念模型

```text
ProjectRef { id, path, displayName, lastOpenedAt, pinned }
  // pinned 只兼容旧数据；排序不再看它，界面不提供置顶
ModuleRef { name }
JdkInstall { id, name, version, homePath, source: import|scan }
ProjectSigningBinding {
  projectPath, inject,
  profile?: { id, storeFile, keyAlias, storeType?, keyPasswordSameAsStore }
}
BuildRequest { projectPath, module, kind, flavorPart, buildType, jdkId, signingProfileId|null, extraArgs[] }
  // signingProfileId：本工程绑定中 inject=true 时的 profile.id；不注入则为 null
ArtifactItem { path, type, size, mtime, buildId }
BuildRecord { id, request, startedAt, endedAt, exitCode, artifacts[] }  // P1 历史
```

### 11.2 存储位置

| 数据 | 位置 |
|------|------|
| 配置 JSON | electron-store 默认用户数据目录（含 JDK 路径登记、`jdk.byProject` 按工程路径记住上次选用的 JDK、`signing.bindings` 按工程路径索引；不含 JDK 二进制） |
| 密码 | keytar service=`PackForge`，account=`signing:<profileId>:store` / `:key`（profileId 为该工程绑定内生成的 id） |
| 本地日志（可选） | `{userData}/logs/packforge-YYYYMMDD.log` |

### 11.3 不入库内容

- 不把 keystore 二进制复制进应用数据（默认只存路径）。
- 不把工程源码镜像进应用目录。
- **不下载、不缓存、不分发 JDK 安装包**；仅登记本机 `homePath`。

---

## 12. 安全与隐私

1. **零遥测：** 无匿名统计、无自动崩溃上报云端。
2. **签名不上云：** 密码仅进系统钥匙串；keystore 留在用户磁盘路径。
3. **日志脱敏：** 替换 `store.password` / `key.password` 的 argv 与可能回显为 `***`。
4. **不改工程：** 不写入 `build.gradle`、默认不修改 `local.properties` / Git 文件。
5. **命令预览打码：** UI 展示的可复制命令默认隐藏密码；如提供「显示密钥」需二次确认。
6. **权限最小化：** 渲染进程不直接 `require('fs')`；经 preload 暴露白名单 API。
7. **不托管 JDK 安装包：** 应用不下载、不缓存、不分发 JDK；仅保存用户选择的本地路径。

---

## 13. 平台差异（Mac / Windows）

| 能力 | macOS | Windows |
|------|-------|---------|
| Wrapper | `gradlew` + 可执行位修复 | `gradlew.bat` |
| 路径 | POSIX；注意空格引号 | 反斜杠；盘符；空格 |
| 钥匙串 | Keychain via keytar | Credential Manager via keytar |
| 杀进程树 | `SIGTERM`/`SIGKILL` 组 | 杀子进程树，避免残留 `java` |
| 安装形态 | dmg/zip | nsis |
| 开发者工具 | 正式包与开发态均保留；快捷键 `Cmd/Ctrl+Alt+Shift+D`，或设置页连点版本号 7 次 | 同左 |

---

## 14. 非功能需求

| 类别 | 要求 |
|------|------|
| 性能 | UI 在持续日志下保持可滚动；主进程避免同步堵死；大日志可环形缓冲（如最近 5000 行 + 溢出写文件） |
| 兼容 | 支持常见 AGP + Wrapper 工程；JDK 17/21 为优先验证矩阵 |
| 可靠性 | 构建失败可重试；取消可恢复到可再次点击打包 |
| 可用性 | 主路径 ≤ 3 次关键点击可达「开始」（项目已打开且 JDK/签名已配置时） |
| 可维护 | TypeScript 严格模式；主/渲染分层清晰；关键服务可单测（任务名拼装、路径检测） |
| 无障碍 | 主要按钮可键盘聚焦；对比度符合深色主题可读 |

---

## 15. 异常与错误码

| 错误码 | 含义 | 用户提示要点 |
|--------|------|--------------|
| `E_NO_WRAPPER` | 未找到 gradlew / gradlew.bat | 请选择含 Wrapper 的 Android 工程目录 |
| `E_NO_SETTINGS` | 无 settings.gradle(.kts) | 目录不像 Gradle 工程 |
| `E_NO_SDK` | 无法解析 Android SDK | 去设置填写 SDK，或配置环境变量 / local.properties |
| `E_NO_JDK` | 未选择有效 JDK | 去设置中的 JDK 导入本机已安装的 JDK |
| `E_JDK_INVALID` | JAVA_HOME 无 java 可执行文件 | 重新选择 JDK 根目录 |
| `E_SIGN_MISSING` | 本工程签名绑定不完整或 keystore 不存在 | 在工作台检查路径与钥匙串中的密码 |
| `E_VARIANT_PARSE` | 无法解析任务/变体 | 尝试刷新；或手动填任务名（若开放） |
| `E_BUILD_FAILED` | Gradle 退出码非 0 | 查看日志；常见为依赖/签名/SDK 组件缺失 |
| `E_BUILD_CANCELLED` | 用户取消 | 可重新打包 |
| `E_ARTIFACT_NONE` | 构建成功但未扫到产物 | 检查模块路径与变体是否匹配 |
| `E_COPY_FAILED` | 复制到目标文件夹失败 | 权限/磁盘空间/路径无效 |
| `E_INSTALL_FAILED` | adb 安装或列设备失败 | 确认 SDK、USB 调试与设备授权 |
| `E_INSTALL_CONFLICT` | 同包名签名不一致 | 可选择卸载该包名后重新安装 |

---

## 16. 里程碑

### MVP（v1.0）

- FR-01～FR-04（含导入本机 JDK，无下载）、FR-05～FR-10（双平台可安装）
- 产物列表 + 复制到文件夹（**无拖出**；无路径复制 / 文件剪贴板）
- 品牌深色 UI 初版 + 应用图标
- 开发任务拆分见仓库 `features/`（F01–F14）

### v1.1

- 常见路径扫描一键导入 JDK（仍非下载）
- 构建历史记录、一键重跑上次配置
- 高级 Gradle 参数、日志导出文件
- 产物过滤与「仅本次构建」智能匹配增强

### v1.2

- 多任务队列（串行）
- 自定义任务名自由输入
- Native symbols 等扩展产物
- 可选：验签信息展示（`apksigner` 若 SDK 可用）

---

## 17. 验收清单（MVP）

- [ ] Mac / Windows 安装包可启动，关于页可见「本地、不上云、无遥测」
- [ ] 选择标准 Android 工程，自动识别对应 Wrapper
- [ ] 多模块可选模块；默认 `app`
- [ ] 能列出或组合出 `assemble`/`bundle` × flavor × buildType，预览任务名正确
- [ ] 导入 ≥2 个 JDK，切换后构建环境使用所选 `JAVA_HOME`
- [ ] 在工作台为本工程绑定签名，release 包使用 injected signing，工程文件无新增密码明文；再次打开同路径自动带出
- [ ] 成功打出 APK 与 AAB 各至少一次（可用演示工程）
- [ ] 产物区显示包体与 mapping（若有），支持单选/多选复制到文件夹
- [ ] 复制到文件夹可用（**无拖出、无路径复制、无文件剪贴板**）
- [ ] 构建日志流式显示；可取消构建
- [ ] 缺 Wrapper / 缺 SDK / 构建失败时错误码与提示符合第 15 章
- [ ] 日志与命令预览中密码已脱敏
- [ ] 开发任务 F01–F14 全部完成后安装包可启动（见 `features/README.md`）

---

## 18. 后续可选能力（明确不进 MVP）

- CI 集成、远程构建代理
- 自动上传 Play Console / 国内应用商店
- IDE 插件形态（Android Studio Plugin）
- 自动管理 / 安装 Android SDK 组件
- JDK 在线下载、镜像分发或应用内缓存安装包
- 团队密钥托管、SSO
- iOS / Flutter 一等打包支持
- 云端崩溃分析、使用统计

---

## 19. 关键产品决策备忘（防摇摆）

1. **只跑项目 Wrapper**，不跑 Android Studio 内置 Gradle。  
2. **变体发现：** 动态 `tasks` 优先（环境与打包一致），静态解析回退。
3. **签名：** 与工程路径绑定；AGP injected properties，不改工程；无独立签名管理页。  
4. **密码：** keytar；UI/日志打码。  
5. **JDK：** 仅导入本机路径并登记；不下载、不缓存安装包；MVP 强制从已登记列表选择；系统 JDK 仅作警告级回退可在设置中开启（默认关）。  
6. **SDK：** 只读检测，设置可覆盖。  
7. **产物分享：** 复制到文件夹；**不做**拖出、复制路径、文件剪贴板。列表仅 APK / AAB / `mapping.txt`。
8. **隐私：** 零遥测；MVP 默认无出站网络。  
9. **品牌：** 当前界面名「匠包」；英文名 PackForge 预留给后续国际化。深色工坊 + 密封箱/盾牌 + Android 绿。
10. **开发拆分：** 实现按 `features/F01`…`F14` 顺序执行；完成后自动 commit-and-push。

---

## 20. 附录：与用户原始要求的映射

| # | 用户要求 | 对应章节 / FR |
|---|----------|----------------|
| 1 | 指定项目路径，自动识别 Mac/Windows gradlew | §8 FR-01，§13 |
| 2 | 添加/管理本机 JDK，打包可选（不做在线下载） | §8 FR-04，§3.2，§11 |
| 3 | 按工程绑定签名文件与密码别名 | §8 FR-05，§12 |
| 4 | 产物带出 + 单选/多选复制到文件夹或剪贴板（无拖出） | §8 FR-07，§10，features/F12 |
| 5 | 读取 buildType/flavor 并组合 assemble/bundle 命令 | §8 FR-03，§9 |
| 6 | 应用名与图标按背景 vibe 生成 | §6 |
| 7 | Mac / Windows 双平台 | §5，§8 FR-10，§13 |
| — | 绕开 Android Studio 上传行为 | §2，§3，§5（仅 Wrapper） |
| — | 技术栈落地 | §5.1 |

---

*本文档为 PackForge（匠包）开发与验收的权威需求基线。实现细节若与本文冲突，先更新 PRD 再改代码。*
