import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  timeout: 60000,
})

/** Turns any failure into a message a person can act on. */
export function errorMessage(e) {
  if (e.response?.data?.detail) return String(e.response.data.detail)
  if (!e.response) return 'Cannot reach the server. Start the backend with: uvicorn main:app --reload'
  return `Something went wrong (status ${e.response.status}).`
}

export const getStatus = () => api.get('/api/status').then((r) => r.data)
export const askQuestion = (question) => api.post('/api/chat', { question }).then((r) => r.data)
export const uploadPdf = (file, onProgress) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/api/upload', form, {
    timeout: 300000,
    onUploadProgress: (e) => e.total && onProgress?.(Math.round((e.loaded / e.total) * 100)),
  }).then((r) => r.data)
}
