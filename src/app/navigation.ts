export const navigationItems = [
  {
    id: 'home',
    label: 'Home',
    title: 'Your campus at a glance',
    description:
      'A personalised overview of campus life will bring together activities, listings, polls, deadlines, and announcements.',
    stage: 5,
  },
  {
    id: 'market',
    label: 'Market',
    title: 'Campus marketplace',
    description:
      'Browse items, requests, tutoring, and original learning resources within the XEC prototype community.',
    stage: 6,
  },
  {
    id: 'campus',
    label: 'Campus',
    title: 'Explore XEC',
    description:
      'The interactive campus map will help members discover buildings, activities, and public pickup points.',
    stage: 8,
  },
  {
    id: 'messages',
    label: 'Messages',
    title: 'Messages',
    description:
      'Example conversations will connect buyers, sellers, and tutors with pickup and transaction coordination.',
    stage: 7,
  },
  {
    id: 'profile',
    label: 'Profile',
    title: 'Your prototype profile',
    description:
      'Your local example profile brings together member listings, exchanges, ratings, saved content, poll activity, and trust controls.',
    stage: 15,
  },
] as const

export type PageId = (typeof navigationItems)[number]['id']

export function isPageId(value: string): value is PageId {
  return navigationItems.some((item) => item.id === value)
}
