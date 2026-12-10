import type { DecisionPoll, PollComment, PollVote } from '../../types/poll'

function atLocalDay(base: Date, daysAhead: number, hour: number, minute: number) {
  const date = new Date(base)
  date.setDate(date.getDate() + daysAhead)
  date.setHours(hour, minute, 0, 0)
  return date.toISOString()
}

export function createXecPolls(now = new Date()): DecisionPoll[] {
  const timestamp = now.toISOString()
  const shared = {
    organisationId: 'xec' as const,
    createdAt: timestamp,
    updatedAt: timestamp,
    currency: 'CNY' as const,
    options: ['yes', 'no'] as ['yes', 'no'],
    moderationStatus: 'visible' as const,
  }
  return [
    {
      ...shared,
      id: 'xec-poll-wireless-keyboard',
      creatorId: 'xec-member-jay',
      creatorName: 'Jay · Example member',
      itemTitle: 'Wireless keyboard for a dorm desk?',
      explanation: 'Quiet keys, compact size, and a two-device connection. Is this worth trying for shared study sessions?',
      kind: 'get',
      voteGoal: 67,
      description: 'A compact wireless keyboard with quiet keys and two-device pairing.',
      price: 199,
      closesAt: atLocalDay(now, 1, 20, 0),
      status: 'open',
    },
    {
      ...shared,
      id: 'xec-poll-desk-organiser',
      creatorId: 'xec-member-min',
      creatorName: 'Min · Example member',
      itemTitle: 'Small desk organiser for study supplies?',
      explanation: 'A zero-vote example for testing a new community question without existing results.',
      kind: 'get',
      voteGoal: 12,
      description: 'A small organiser for notebooks and stationery.',
      price: 45,
      closesAt: atLocalDay(now, 3, 18, 0),
      status: 'open',
    },
    {
      ...shared,
      id: 'xec-poll-monitor-arm',
      creatorId: 'xec-member-lin',
      creatorName: 'Lin · Example member',
      itemTitle: 'Second-hand monitor arm?',
      explanation: 'A closed tied example: adjustable, but the mounting condition would need a careful check.',
      kind: 'get',
      voteGoal: 40,
      description: 'An adjustable second-hand monitor arm.',
      price: 80,
      closesAt: atLocalDay(now, -1, 18, 0),
      status: 'closed',
    },
    {
      ...shared,
      id: 'xec-poll-photography-workshop',
      creatorId: 'xec-member-min',
      creatorName: 'Min · Example member',
      itemTitle: 'Join a beginner photography workshop?',
      kind: 'do',
      voteGoal: 10,
      description: 'A one-hour example session on composition using a phone camera.',
      explanation: 'I want to get better at framing photos and would like advice on whether a group class would help.',
      closesAt: atLocalDay(now, 4, 18, 0),
      status: 'open',
    },
  ]
}

function exampleVotes(pollId: string, yesCount: number, noCount: number, votedAt: string): PollVote[] {
  return [
    ...Array.from({ length: yesCount }, () => 'yes' as const),
    ...Array.from({ length: noCount }, () => 'no' as const),
  ].map((choice, index) => ({
    id: `${pollId}-vote-${index + 1}`,
    organisationId: 'xec',
    pollId,
    memberId: `xec-example-voter-${index + 1}`,
    choice,
    votedAt,
  }))
}

export function createXecPollData(now = new Date()) {
  const timestamp = now.toISOString()
  return {
    polls: createXecPolls(now),
    votes: [
      ...exampleVotes('xec-poll-wireless-keyboard', 42, 18, timestamp),
      ...exampleVotes('xec-poll-monitor-arm', 12, 12, timestamp),
    ],
    comments: [
      {
        id: 'xec-comment-keyboard-1',
        organisationId: 'xec' as const,
        targetType: 'buyOrSkipPoll' as const,
        targetId: 'xec-poll-wireless-keyboard',
        authorId: 'xec-member-min',
        authorName: 'Min · Example member',
        body: 'I would check the key noise in person and whether both devices reconnect reliably.',
        createdAt: timestamp,
        status: 'visible' as const,
      },
      {
        id: 'xec-comment-keyboard-2',
        organisationId: 'xec' as const,
        targetType: 'buyOrSkipPoll' as const,
        targetId: 'xec-poll-wireless-keyboard',
        authorId: 'xec-member-lin',
        authorName: 'Lin · Example member',
        body: 'Skip if it does not fit your desk comfortably; the compact layout may take time to learn.',
        createdAt: timestamp,
        status: 'visible' as const,
      },
    ] satisfies PollComment[],
  }
}

export const xecPollData = createXecPollData()
