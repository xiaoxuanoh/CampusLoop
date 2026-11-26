type HomeEntity = {
  id: string
  organisationId: 'xec'
}

export type HomeData = {
  listings: Array<
    HomeEntity & {
      title: string
      category: string
      price?: number
      currency?: 'CNY'
      condition?: string
    }
  >
  announcement: HomeEntity & {
    title: string
    body: string
  }
}
