import type {
  CommunityReport,
  MemberProfile,
  ProfileExchange,
  ProfileReview,
} from '../../types/profile'

function daysAgo(base: Date, days: number, hour: number) {
  const date = new Date(base)
  date.setDate(date.getDate() - days)
  date.setHours(hour, 0, 0, 0)
  return date.toISOString()
}

export function createXecProfileData(now = new Date()) {
  const members: MemberProfile[] = [
    {
      id: 'xec-member-alex',
      organisationId: 'xec',
      displayName: 'Alex',
      memberType: 'student',
      role: 'member',
      verificationStatus: 'prototypeVerified',
      bio: 'Your local example profile for exploring marketplace, planning, poll, and trust workflows.',
      joinedAt: '2026-09-01T00:00:00.000Z',
    },
    {
      id: 'xec-member-jay',
      organisationId: 'xec',
      displayName: 'Jay',
      memberType: 'student',
      role: 'member',
      verificationStatus: 'prototypeVerified',
      bio: 'Example student seller, tutor, and study-resource creator. All activity is fictional prototype data.',
      joinedAt: '2026-09-03T00:00:00.000Z',
    },
    {
      id: 'xec-member-mira',
      organisationId: 'xec',
      displayName: 'Mira',
      memberType: 'student',
      role: 'member',
      verificationStatus: 'prototypeVerified',
      bio: 'Example student offering physical items, language practice, and original learning resources.',
      joinedAt: '2026-09-05T00:00:00.000Z',
    },
    {
      id: 'xec-member-min',
      organisationId: 'xec',
      displayName: 'Min',
      memberType: 'student',
      role: 'moderator',
      verificationStatus: 'prototypeVerified',
      bio: 'Fictional moderator-role example. This label grants no real permissions or authority.',
      joinedAt: '2026-09-08T00:00:00.000Z',
    },
    {
      id: 'xec-member-lin',
      organisationId: 'xec',
      displayName: 'Lin',
      memberType: 'staff',
      role: 'organisationAdmin',
      verificationStatus: 'prototypeVerified',
      bio: 'Fictional staff and organisation-administrator role example. No official XJTLU system or administration access exists.',
      joinedAt: '2026-09-10T00:00:00.000Z',
    },
  ]

  const exchanges: ProfileExchange[] = [
    {
      id: 'xec-exchange-alex-calculator',
      organisationId: 'xec',
      memberId: 'xec-member-alex',
      otherMemberId: 'xec-member-mira',
      listingId: 'xec-listing-calculator',
      completedAt: daysAgo(now, 4, 17),
      pickupPointId: 'xec-pickup-a-main-entrance',
    },
    {
      id: 'xec-exchange-jay-template',
      organisationId: 'xec',
      memberId: 'xec-member-jay',
      otherMemberId: 'xec-member-min',
      listingId: 'xec-resource-study-template',
      completedAt: daysAgo(now, 7, 18),
      pickupPointId: 'xec-pickup-d-reception',
    },
  ]

  const reviews: ProfileReview[] = [
    {
      id: 'xec-review-alex-from-mira',
      organisationId: 'xec',
      transactionId: 'xec-exchange-alex-calculator',
      raterId: 'xec-member-mira',
      ratedMemberId: 'xec-member-alex',
      score: 5,
      review: 'Example review: clear coordination and arrived at the agreed public meeting time.',
      createdAt: daysAgo(now, 4, 18),
    },
    {
      id: 'xec-review-mira-from-alex',
      organisationId: 'xec',
      transactionId: 'xec-exchange-alex-calculator',
      raterId: 'xec-member-alex',
      ratedMemberId: 'xec-member-mira',
      score: 5,
      review: 'Example review: the calculator matched the description and the handover was straightforward.',
      createdAt: daysAgo(now, 4, 18),
    },
    {
      id: 'xec-review-jay-from-min',
      organisationId: 'xec',
      transactionId: 'xec-exchange-jay-template',
      raterId: 'xec-member-min',
      ratedMemberId: 'xec-member-jay',
      score: 4,
      review: 'Example review: useful original template and responsive coordination in the local example thread.',
      createdAt: daysAgo(now, 7, 19),
    },
  ]

  const reports: CommunityReport[] = [
    {
      id: 'xec-report-recorded-lesson',
      organisationId: 'xec',
      reporterId: 'xec-member-alex',
      targetType: 'marketplaceListing',
      targetId: 'xec-resource-recorded-lesson',
      targetLabel: 'Student-created recorded revision lesson',
      reason: 'copyright',
      details: 'Fictional example concern submitted to demonstrate private report review and context retention.',
      status: 'submitted',
      createdAt: daysAgo(now, 1, 12),
      updatedAt: daysAgo(now, 1, 12),
      appealStatus: 'notRequested',
    },
    {
      id: 'xec-report-member-min',
      organisationId: 'xec',
      reporterId: 'xec-member-alex',
      targetType: 'member',
      targetId: 'xec-member-min',
      targetLabel: 'Min · Example member',
      reason: 'harassment',
      details: 'Fictional resolved report used only to demonstrate an appeal/review path.',
      status: 'actionTaken',
      createdAt: daysAgo(now, 6, 10),
      updatedAt: daysAgo(now, 5, 15),
      reviewedAt: daysAgo(now, 5, 15),
      resolutionNote: 'Example action recorded locally. No real sanction, investigation, or external enforcement occurred.',
      appealStatus: 'notRequested',
    },
  ]

  return { members, exchanges, reviews, reports }
}

export const xecProfileData = createXecProfileData()
