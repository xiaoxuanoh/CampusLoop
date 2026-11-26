import { useMarketplace } from '../marketplace/marketplaceStore'
import { useTrust } from '../profile/trustStore'
import { ConversationThread } from './ConversationThread'
import { useMessaging } from './messagingStore'

export function MessagesPage() {
  const {
    conversations,
    activeConversationId,
    setActiveConversationId,
  } = useMessaging()
  const { listings } = useMarketplace()
  const { blockedMemberIds } = useTrust()
  const activeConversation =
    conversations.find((item) => item.id === activeConversationId) ?? conversations[0]
  const activeListing = listings.find(
    (listing) => listing.id === activeConversation?.listingId,
  )

  return (
    <div className="messages-page">
      <header className="market-heading">
        <div>
          <p className="eyebrow">Local prototype communication</p>
          <h1>Messages</h1>
          <p>
            Coordinate with example buyers, sellers, and tutors without exchanging
            WeChat details. No real messaging service is connected.
          </p>
        </div>
      </header>

      <div className="messages-layout">
        <section className="conversation-list" aria-labelledby="conversation-list-title">
          <h2 id="conversation-list-title">Conversations</h2>
          <ul>
            {conversations.map((conversation) => {
              const listing = listings.find((item) => item.id === conversation.listingId)
              const active = conversation.id === activeConversation?.id
              const blocked = blockedMemberIds.has(conversation.participantId)
              return (
                <li key={conversation.id}>
                  <button
                    type="button"
                    aria-current={active ? 'true' : undefined}
                    onClick={() => setActiveConversationId(conversation.id)}
                  >
                    <strong>{conversation.participantName}</strong>
                    <span>{listing?.title ?? 'Prototype conversation'}</span>
                    <small>{blocked ? 'Blocked locally' : 'Local preview'}</small>
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        {activeConversation && activeListing ? (
          <ConversationThread conversation={activeConversation} listing={activeListing} />
        ) : (
          <section className="market-empty">
            <h2>No conversation selected</h2>
            <p>Open a listing in Market and contact its author to begin.</p>
            <a href="#market">Browse Market</a>
          </section>
        )}
      </div>
    </div>
  )
}
