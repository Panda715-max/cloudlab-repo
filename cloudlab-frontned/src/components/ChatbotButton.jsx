import { useEffect, useState } from 'react'

const ChatbotButton = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 480)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) {
    return null
  }

  return (
    <button type="button" className="chatbot-button" aria-label="Open CloudLab assistant">
      <span className="chatbot-button__icon">💬</span>
      <span className="chatbot-button__label">CloudLab Assistant</span>
    </button>
  )
}

export default ChatbotButton

