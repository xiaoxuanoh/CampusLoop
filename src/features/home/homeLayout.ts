export const homeCards = {
  map: { label: 'Campus map', required: true },
  notice: { label: 'Community notice', required: true },
  activity: { label: 'Upcoming activity', required: false },
  coursework: { label: 'Upcoming coursework', required: false },
  poll: { label: 'Should I?', required: false },
  market: { label: 'Recommended in Market', required: false },
  shortcuts: { label: 'Quick links', required: false },
} as const

export type HomeCardId = keyof typeof homeCards
export type HomeCardSetting = { id: HomeCardId; visible: boolean }

const storageKey = 'campusloop.home-layout.v1'
export const defaultHomeLayout: HomeCardSetting[] = (Object.keys(homeCards) as HomeCardId[])
  .map((id) => ({ id, visible: true }))

export function readHomeLayout(): HomeCardSetting[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    if (!Array.isArray(stored)) return defaultHomeLayout

    const layout: HomeCardSetting[] = []
    const remaining = new Set(defaultHomeLayout.map(({ id }) => id))
    for (const item of stored) {
      const id = item?.id as HomeCardId
      if (!remaining.delete(id)) continue
      layout.push({ id, visible: homeCards[id].required || item.visible !== false })
    }
    return [...layout, ...defaultHomeLayout.filter(({ id }) => remaining.has(id))]
  } catch {
    return defaultHomeLayout
  }
}

export function storeHomeLayout(layout: HomeCardSetting[]) {
  localStorage.setItem(storageKey, JSON.stringify(layout))
}
