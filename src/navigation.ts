export const PAGE_IDS = ['workbench'] as const

export type PageId = (typeof PAGE_IDS)[number]

export const PAGE_LABELS: Record<PageId, string> = {
  workbench: '工作台',
}

export const DEFAULT_PAGE: PageId = 'workbench'
