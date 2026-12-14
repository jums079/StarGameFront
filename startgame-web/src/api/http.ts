import axios from 'axios'

// baseURL relativa: em desenvolvimento o Vite redireciona /api para a sua
// API C# (veja o proxy no vite.config.ts), então não há problema de CORS.
export const http = axios.create({
  baseURL: '/api',
  timeout: 15000,
})

// Transforma qualquer erro em uma mensagem amigável para a tela.
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Não consegui falar com a API. Confira se ela está rodando em http://localhost:5085.'
    }

    const data: unknown = error.response.data
    if (typeof data === 'object' && data !== null) {
      const body = data as Record<string, unknown>
      const message = body.message ?? body.detail ?? body.title
      if (typeof message === 'string') return message
    }
    if (typeof data === 'string' && data.length > 0 && data.length < 200) {
      return data
    }
    return `A API respondeu com erro ${error.response.status}.`
  }

  return 'Algo inesperado aconteceu. Tente novamente.'
}
