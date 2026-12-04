/** 各语言产品名。当前界面只用中文；接入国际化后英文区显示 PackForge。 */
export const PRODUCT_NAME_BY_LOCALE = {
  zh: '匠包',
  en: 'PackForge',
} as const

export const PRODUCT_NAME = PRODUCT_NAME_BY_LOCALE.zh
export const PRODUCT_SLOGAN = '本地锻造，不上云'

export const PROJECT_REPO_URL = 'https://github.com/CongDuang/PackForge'

/** 关于页固定披露（语义不可删，可微调标点）。 */
export const PRIVACY_POINTS = [
  '本应用不上传签名、不上传工程源码',
  '无使用分析遥测；MVP 默认无出站网络',
  '签名密码保存在系统钥匙串；keystore 仅存本地路径',
  '仅使用项目 Gradle Wrapper，不经 Android Studio IDE 打包路径',
] as const
