import type { PollKind } from '../../types/poll'

export type PollFormInput = {
  itemTitle: string
  kind: PollKind
  voteGoal: string
  price: string
  description: string
  explanation: string
  closesAt: string
  imageAlt: string
  imageSelected: boolean
}

export type PollField = 'itemTitle' | 'voteGoal' | 'price' | 'explanation' | 'closesAt' | 'imageAlt'
export type PollErrors = Partial<Record<PollField, string>>

export function validatePoll(input: PollFormInput, now = new Date()): PollErrors {
  const errors: PollErrors = {}
  if (!input.itemTitle.trim()) errors.itemTitle = 'Enter an item title or question.'
  if (!Number.isSafeInteger(Number(input.voteGoal)) || Number(input.voteGoal) < 1) {
    errors.voteGoal = 'Enter a total-vote goal as a whole number greater than zero.'
  }
  if (input.price.trim() && (!Number.isFinite(Number(input.price)) || Number(input.price) < 0)) {
    errors.price = 'Enter a price of zero or more, or leave it blank.'
  }
  if (!input.explanation.trim()) errors.explanation = 'Add a short explanation so members can give useful advice.'
  if (!input.closesAt) errors.closesAt = 'Choose a closing date and time.'
  else {
    const closingDate = new Date(input.closesAt)
    if (Number.isNaN(closingDate.getTime())) errors.closesAt = 'Enter a valid closing date and time.'
    else if (closingDate <= now) errors.closesAt = 'Choose a closing date and time in the future.'
  }
  if (input.imageSelected && !input.imageAlt.trim()) errors.imageAlt = 'Describe the selected image for members who cannot see it.'
  return errors
}
