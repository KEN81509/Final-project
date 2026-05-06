import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const getBotResponse = (question) => {
  const normalized = question.toLowerCase()

  if (/\b(cart|shopping cart|add to cart|continue shopping|continue shopping)\b/.test(normalized)) {
    return 'Your cart keeps items while you continue shopping. Open the Cart page to update quantities or remove items, then proceed to payment when ready.'
  }

  if (/\b(pay|payment|mpesa|checkout|lipa na mpesa|lipa)\b/.test(normalized)) {
    return 'To pay, open the Cart page and click Proceed to Payment. On the Mpesa payment page, enter your phone number and submit the request.'
  }

  if (/\b(product|products|available|stock|price|cost|item)\b/.test(normalized)) {
    return 'We offer fresh produce and garden items. Browse the home page to view all products and their prices.'
  }

  if (/\b(signup|signin|login|account|register)\b/.test(normalized)) {
    return 'Use Signin to access your account or Signup to create a new one. Once signed in, you can shop and pay more easily.'
  }

  if (/\b(delivery|shipping|location|pickup|order)\b/.test(normalized)) {
    return 'Orders are processed through Mpesa. After paying, the seller will contact you for delivery or pickup details.'
  }

  if (/\b(help|support|question|assist|how do i)\b/.test(normalized)) {
    return 'I can help with product browsing, cart management, and Mpesa payment. Ask me things like "How do I pay?" or "Can I continue shopping?"'
  }

  return 'I’m sorry, I did not understand that exactly. Please ask about cart, payment, products, or ordering. Example: "How do I pay with Mpesa?"'
}

const suggestions = [
  'How do I pay with Mpesa?',
  'Can I continue shopping after adding items?',
  'How do I view my cart?',
  'What products are available?'
]

const Chatbot = () => {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I’m the SokoGarden assistant. Ask me anything about products, cart, or payment.',
    },
  ])
  const [isOpen, setIsOpen] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const addBotMessage = (text) => {
    setMessages((prev) => [...prev, { sender: 'bot', text }])
  }

  const addUserMessage = (text) => {
    setMessages((prev) => [...prev, { sender: 'user', text }])
  }

  const handleSend = (event) => {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return

    addUserMessage(trimmed)
    setInput('')
    setTimeout(() => addBotMessage(getBotResponse(trimmed)), 200)
  }

  const handleSuggestion = (suggestion) => {
    addUserMessage(suggestion)
    setTimeout(() => addBotMessage(getBotResponse(suggestion)), 200)
  }

  const toggleOpen = () => {
    setIsOpen((prev) => !prev)
  }

  return (
    <div style={styles.widgetContainer}>
      {isOpen && (
        <div style={styles.chatPanel}>
          <div style={styles.panelHeader}>
            <div>
              <div style={styles.panelTitle}>SokoBot</div>
              <div style={styles.panelSubtitle}>Ask about cart, products, or Mpesa payment.</div>
            </div>
            <button onClick={toggleOpen} style={styles.closeButton} aria-label="Close chat">
              ×
            </button>
          </div>

          <div style={styles.chatWindow}>
            {messages.map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                style={message.sender === 'bot' ? styles.botMessage : styles.userMessage}
              >
                <div style={styles.messageBubble(message.sender === 'bot')}>
                  <p style={styles.messageText}>{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form style={styles.inputArea} onSubmit={handleSend}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              style={styles.input}
            />
            <button type="submit" style={styles.sendButton}>
              Send
            </button>
          </form>

          <div style={styles.suggestionArea}>
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => handleSuggestion(suggestion)}
                style={styles.suggestionButton}
              >
                {suggestion}
              </button>
            ))}
          </div>

          <div style={styles.panelFooter}>
            <Link to="/makepayment" style={styles.paymentLink}>
              Go to Mpesa payment
            </Link>
          </div>
        </div>
      )}

      <button onClick={toggleOpen} style={styles.chatButton} aria-label="Open chat">
        💬
      </button>
    </div>
  )
}

const styles = {
  widgetContainer: {
    position: 'fixed',
    right: '24px',
    bottom: '24px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '12px',
  },
  chatButton: {
    width: '72px',
    height: '72px',
    borderRadius: '50%',
    border: 'none',
    background: 'linear-gradient(135deg, #10b981, #3b82f6)',
    color: '#fff',
    fontSize: '28px',
    cursor: 'pointer',
    boxShadow: '0 18px 36px rgba(16, 185, 129, 0.2)',
    display: 'grid',
    placeItems: 'center',
  },
  chatPanel: {
    width: '340px',
    maxWidth: '92vw',
    background: '#ffffff',
    borderRadius: '24px',
    boxShadow: '0 24px 64px rgba(15, 23, 42, 0.18)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  panelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '16px 18px',
    background: '#f8fafc',
    borderBottom: '1px solid #e2e8f0',
  },
  panelTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    color: '#111827',
  },
  panelSubtitle: {
    marginTop: '4px',
    color: '#6b7280',
    fontSize: '0.85rem',
  },
  closeButton: {
    border: 'none',
    background: 'transparent',
    fontSize: '22px',
    lineHeight: 1,
    cursor: 'pointer',
    color: '#374151',
  },
  chatWindow: {
    minHeight: '360px',
    maxHeight: '420px',
    overflowY: 'auto',
    padding: '16px',
    background: '#f1f5f9',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  botMessage: {
    display: 'flex',
    justifyContent: 'flex-start',
  },
  userMessage: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  messageBubble: (isBot) => ({
    maxWidth: '82%',
    padding: '12px 14px',
    borderRadius: isBot ? '18px 18px 18px 6px' : '18px 18px 6px 18px',
    background: isBot ? '#ffffff' : '#3b82f6',
    color: isBot ? '#111827' : '#ffffff',
    boxShadow: isBot ? '0 10px 24px rgba(15, 23, 42, 0.08)' : '0 10px 24px rgba(59, 130, 246, 0.18)',
  }),
  messageText: {
    margin: 0,
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
  },
  inputArea: {
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    gap: '10px',
    padding: '16px',
    borderTop: '1px solid #e2e8f0',
    background: '#ffffff',
  },
  input: {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '14px',
    border: '1px solid #d1d5db',
    outline: 'none',
    fontSize: '0.95rem',
  },
  sendButton: {
    borderRadius: '14px',
    border: 'none',
    background: '#3b82f6',
    color: '#fff',
    padding: '12px 16px',
    fontWeight: 700,
    cursor: 'pointer',
  },
  suggestionArea: {
    padding: '14px 16px 18px',
    background: '#f8fafc',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    borderTop: '1px solid #e2e8f0',
  },
  suggestionButton: {
    flex: '1 0 48%',
    padding: '10px 12px',
    borderRadius: '14px',
    border: '1px solid #d1d5db',
    background: '#ffffff',
    color: '#111827',
    cursor: 'pointer',
    fontSize: '0.9rem',
    textAlign: 'left',
  },
  panelFooter: {
    padding: '14px 16px 18px',
    background: '#ffffff',
    borderTop: '1px solid #e2e8f0',
  },
  paymentLink: {
    display: 'inline-block',
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: 600,
  },
}

export default Chatbot
