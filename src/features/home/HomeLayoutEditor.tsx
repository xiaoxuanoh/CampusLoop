import { defaultHomeLayout, homeCards } from './homeLayout'
import type { HomeCardSetting } from './homeLayout'

type HomeLayoutEditorProps = {
  draft: HomeCardSetting[]
  onChange: (layout: HomeCardSetting[]) => void
  onCancel: () => void
  onSave: () => void
}

export function HomeLayoutEditor({ draft, onChange, onCancel, onSave }: HomeLayoutEditorProps) {
  const move = (index: number, step: number) => {
    const next = index + step
    if (next < 0 || next >= draft.length) return
    const reordered = [...draft]
    reordered[index] = draft[next]
    reordered[next] = draft[index]
    onChange(reordered)
  }

  return (
    <section className="home-layout-editor" id="home-layout-editor" aria-labelledby="home-layout-title">
      <h2 id="home-layout-title" tabIndex={-1}>Edit Home</h2>
      <p>Reorder cards or hide optional ones. Your saved layout applies to this browser.</p>
      <ol>
        {draft.map(({ id, visible }, index) => {
          const { label, required } = homeCards[id]
          return (
            <li key={id}>
              {required ? <span>{label} <small>Always shown</small></span> : (
                <label>
                  <input
                    type="checkbox"
                    checked={visible}
                    onChange={(event) => onChange(draft.map((card) => card.id === id ? { ...card, visible: event.target.checked } : card))}
                  />
                  {label}
                </label>
              )}
              <div className="home-layout-editor__move">
                <button className="secondary-action" type="button" aria-label={`Move ${label} up`} aria-disabled={index === 0} onClick={() => move(index, -1)}>↑</button>
                <button className="secondary-action" type="button" aria-label={`Move ${label} down`} aria-disabled={index === draft.length - 1} onClick={() => move(index, 1)}>↓</button>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="home-layout-editor__actions">
        <button className="primary-action" type="button" onClick={onSave}>Save layout</button>
        <button className="secondary-action" type="button" onClick={onCancel}>Cancel</button>
        <button className="secondary-action" type="button" onClick={() => onChange(defaultHomeLayout)}>Restore defaults</button>
      </div>
    </section>
  )
}
