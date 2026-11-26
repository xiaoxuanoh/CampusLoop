import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  getCategoryLabel,
  marketplaceCategories,
} from '../../types/marketplace'
import type {
  MarketplaceCategory,
  MarketplaceListing,
} from '../../types/marketplace'
import { useMarketplace } from './marketplaceStore'

type ListingFormProps = {
  onCancel: () => void
  onCreated: (listing: MarketplaceListing) => void
}

export function ListingForm({ onCancel, onCreated }: ListingFormProps) {
  const { addListing } = useMarketplace()
  const [kind, setKind] = useState<'sale' | 'request'>('sale')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<MarketplaceCategory>('textbooks')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [condition, setCondition] = useState('')
  const [rulesAccepted, setRulesAccepted] = useState(false)
  const [error, setError] = useState('')
  const needsLearningConfirmation =
    category === 'tutoring' || category === 'originalStudyResources'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const numericPrice = price.trim() === '' ? undefined : Number(price)

    if (title.trim().length < 3) {
      setError('Enter a title with at least three characters.')
      return
    }
    if (description.trim().length < 10) {
      setError('Describe the item, request, tutoring, or resource in at least ten characters.')
      return
    }
    if (kind === 'sale' && numericPrice === undefined) {
      setError('Enter a sale price. Use zero for a free item.')
      return
    }
    if (numericPrice !== undefined && (!Number.isFinite(numericPrice) || numericPrice < 0)) {
      setError('Price or budget must be a non-negative number.')
      return
    }
    if (needsLearningConfirmation && !rulesAccepted) {
      setError('Confirm the academic-integrity and originality rules before publishing.')
      return
    }

    const listing = addListing({
      kind,
      title: title.trim(),
      category,
      description: description.trim(),
      condition: condition.trim() || undefined,
      price: numericPrice,
    })
    onCreated(listing)
  }

  return (
    <div className="listing-form-page">
      <button className="back-button" type="button" onClick={onCancel}>
        Cancel and return to Market
      </button>
      <header className="market-section-heading">
        <p className="eyebrow">Local prototype post</p>
        <h1>Create a marketplace post</h1>
        <p>
          Publish an example sale or item request to this in-memory preview. No
          real account, payment, or permanent backend is used.
        </p>
      </header>

      <div className="listing-form-layout">
        <form className="listing-form" onSubmit={handleSubmit} noValidate>
          <fieldset className="post-type-fieldset">
            <legend>Post type</legend>
            <label>
              <input
                type="radio"
                name="post-type"
                value="sale"
                checked={kind === 'sale'}
                onChange={() => setKind('sale')}
              />
              Sell or offer
            </label>
            <label>
              <input
                type="radio"
                name="post-type"
                value="request"
                checked={kind === 'request'}
                onChange={() => setKind('request')}
              />
              Request an item
            </label>
          </fieldset>

          <label htmlFor="listing-title">Title</label>
          <input
            id="listing-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={kind === 'sale' ? 'Item or offer title' : 'Item you are looking for'}
          />

          <label htmlFor="listing-category">Category</label>
          <select
            id="listing-category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value as MarketplaceCategory)
              setRulesAccepted(false)
            }}
          >
            {marketplaceCategories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
          <p className="field-help">Prototype categories; final category policy requires confirmation.</p>

          <label htmlFor="listing-description">Description</label>
          <textarea
            id="listing-description"
            rows={5}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Describe condition, format, needs, or availability clearly."
          />

          <label htmlFor="listing-condition">Condition or preferred condition (optional)</label>
          <input
            id="listing-condition"
            value={condition}
            onChange={(event) => setCondition(event.target.value)}
            placeholder="For example: used, working well"
          />

          <label htmlFor="listing-price">
            {kind === 'sale' ? 'Price in CNY' : 'Maximum budget in CNY (optional)'}
          </label>
          <input
            id="listing-price"
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder={kind === 'sale' ? 'Use 0 for free' : 'Optional'}
          />

          <section className="form-rules" aria-labelledby="post-rules-title">
            <h2 id="post-rules-title">Before publishing</h2>
            <p>
              No prohibited, stolen, misleading, or deceptive content. Food must
              be sealed, unopened, labelled, and within date. Pickup points must
              be public; never include dormitory rooms or live locations.
            </p>
            {needsLearningConfirmation && (
              <label className="rules-checkbox">
                <input
                  type="checkbox"
                  checked={rulesAccepted}
                  onChange={(event) => setRulesAccepted(event.target.checked)}
                />
                I confirm original/permitted material and no assessed-work
                completion, cheating, impersonation, unauthorised recordings, or
                academic guarantees.
              </label>
            )}
          </section>

          <p className="form-error" role="alert">{error}</p>
          <div className="form-actions">
            <button className="primary-action" type="submit">
              {kind === 'sale' ? 'Publish local listing' : 'Publish local request'}
            </button>
            <button className="secondary-action" type="button" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>

        <aside className="form-preview" aria-label="Post preview">
          <p className="card-kicker">Live preview</p>
          <div className="listing-visual" aria-hidden="true">
            <span>{getCategoryLabel(category)}</span>
          </div>
          <h2>{title.trim() || 'Your post title'}</h2>
          <p>{description.trim() || 'Your description will appear here.'}</p>
          <strong>
            {price === '' ? (kind === 'request' ? 'Budget to discuss' : 'Price required') : `¥${price}`}
          </strong>
        </aside>
      </div>
    </div>
  )
}
