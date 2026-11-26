import { useCallback, useState } from 'react'
import { askQuestion, errorMessage } from '../services/api'

let nextId = 1

export function useChat() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const send = useCallback(async (text) => {
    const question = text.trim()
    if (!question || loading) return
    setMessages((m) => [...m, { id: nextId++, role: 'user', content: question }])
    setLoading(true)
    try {
      const { answer, sources } = await askQuestion(question)
      setMessages((m) => [...m, { id: nextId++, role: 'assistant', content: answer, sources }])
    } catch (e) {
      setMessages((m) => [...m, { id: nextId++, role: 'assistant', content: errorMessage(e), error: true }])
    } finally {
      setLoading(false)
    }
  }, [loading])

  const clear = useCallback(() => setMessages([]), [])
  return { messages, loading, send, clear }
}
