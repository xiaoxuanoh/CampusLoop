export type PollFormInput = {
  itemTitle: string
  price: string
  explanation: string
  closesAt: string
  imageAlt: string
  imageSelected: boolean
}

export type PollField = 'itemTitle' | 'price' | 'explanation' | 'closesAt' | 'imageAlt'
export type PollErrors = Partial<Record<PollField, string>>

export function validatePoll(input: PollFormInput, now = new Date()): PollErrors {
  const errors: PollErrors = {}
  if (!input.itemTitle.trim()) errors.itemTitle = 'Enter an item title or question.'
  if (!input.price) errors.price = 'Enter the proposed price in CNY.'
  else if (!Number.isFinite(Number(input.price)) || Number(input.price) <= 0) errors.price = 'Enter a price greater than zero.'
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
