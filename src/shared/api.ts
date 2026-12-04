import type { Result } from './result'
import type {
  AppSettings,
  ArtifactItem,
  BuildKind,
  BuildLogEvent,
  BuildRequest,
  BuildStatusEvent,
  JdkInstall,
  JdkRegistry,
  ProjectRef,
  ProjectSigningBinding,
  ProjectValidation,
  VariantDiscovery,
} from './types'

export type ProjectSigningInput = {
  inject: boolean
  storeFile?: string
  keyAlias?: string
  storeType?: string
  storePassword?: string
  keyPassword?: string
  keyPasswordSameAsStore?: boolean
}

export type ScanArtifactsInput = {
  projectPath: string
  module: string
  flavorPart: string
  buildType: string
  kind: BuildKind
  showAllModuleArtifacts?: boolean
}

/**
 * 渲染进程唯一能力入口：`window.packforge`。
 * 约定：invoke 一律返回 Result；事件 API 返回取消订阅函数。
 */
export type PackforgeApi = {
  getSettings: () => Promise<Result<AppSettings>>
  setSettings: (partial: Partial<AppSettings>) => Promise<Result<AppSettings>>
  pickDirectory: () => Promise<Result<string>>
  pickFile: () => Promise<Result<string>>
  validateProject: (projectPath: string) => Promise<Result<ProjectValidation>>
  listRecentProjects: () => Promise<Result<ProjectRef[]>>
  openProject: (projectPath: string) => Promise<Result<ProjectValidation>>
  removeRecentProject: (id: string) => Promise<Result<void>>
  listModules: (
    projectPath: string,
  ) => Promise<Result<{ modules: string[]; defaultModule: string; parseWarning?: string }>>
  discoverVariants: (
    projectPath: string,
    module: string,
    jdkId?: string | null,
  ) => Promise<Result<VariantDiscovery>>
  /** 停掉进行中的动态发现，改为读取模块 build.gradle(.kts) */
  cancelVariantDiscovery: () => Promise<Result<void>>
  previewTaskName: (
    req: Pick<BuildRequest, 'module' | 'kind' | 'flavorPart' | 'buildType'>,
  ) => Promise<Result<{ taskName: string }>>
  listJdks: () => Promise<Result<JdkRegistry>>
  importJdk: (homePath: string) => Promise<Result<JdkInstall>>
  removeJdk: (id: string) => Promise<Result<void>>
  setDefaultJdk: (id: string | null) => Promise<Result<void>>
  setProjectJdk: (projectPath: string, jdkId: string) => Promise<Result<void>>
  getProjectSigning: (projectPath: string) => Promise<Result<ProjectSigningBinding | null>>
  upsertProjectSigning: (
    projectPath: string,
    input: ProjectSigningInput,
  ) => Promise<Result<ProjectSigningBinding>>
  clearProjectSigning: (projectPath: string) => Promise<Result<void>>
  buildSigningInjectArgs: (
    projectPath: string,
  ) => Promise<Result<{ args: string[]; previewArgs: string[] }>>
  resolveBuildEnv: (input: {
    projectPath: string
    jdkId: string | null
  }) => Promise<
    Result<{
      env: Record<string, string>
      javaHome: string
      androidHome: string
      diagnosis: string[]
      gradleUserHome: string | null
    }>
  >
  startBuild: (request: BuildRequest) => Promise<Result<{ buildId: string }>>
  cancelBuild: (buildId: string) => Promise<Result<void>>
  onBuildLog: (cb: (e: BuildLogEvent) => void) => () => void
  onBuildStatus: (cb: (e: BuildStatusEvent) => void) => () => void
  onMenuPickProject: (cb: () => void) => () => void
  onMenuOpenRecent: (cb: (projectPath: string) => void) => () => void
  /** 点击构建结果的系统通知 */
  onBuildNotificationClick: (cb: () => void) => () => void
  scanArtifacts: (input: ScanArtifactsInput) => Promise<Result<{ items: ArtifactItem[] }>>
  copyArtifactsToFolder: (
    paths: string[],
    targetDir: string,
  ) => Promise<Result<{ copied: string[] }>>
  showItemInFolder: (path: string) => Promise<Result<void>>
  /** 切换开发者工具（特殊触发；dev / 正式包均可用） */
  toggleDevTools: () => Promise<Result<void>>
  /** 用系统浏览器打开项目仓库，不在应用窗口里加载 */
  openProjectRepo: () => Promise<Result<void>>
  listAdbDevices: (
    projectPath: string,
  ) => Promise<Result<{ devices: AdbDevice[]; aaptAvailable: boolean }>>
  installApk: (input: InstallApkInput) => Promise<Result<{ packageName: string | null }>>
}

export type AdbDevice = {
  serial: string
  model?: string
}

export type InstallApkInput = {
  apkPath: string
  serial: string
  uninstallSamePackageFirst: boolean
  projectPath: string
  /** 冲突回退时由上次错误带入，避免再依赖 aapt */
  packageName?: string
}
