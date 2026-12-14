import { useState, type FormEvent } from 'react'
import { searchGames } from '../api/games'
import { getErrorMessage } from '../api/http'
import { GameCard } from '../components/GameCard'
import { SkeletonGrid } from '../components/SkeletonGrid'
import { StateMessage } from '../components/StateMessage'
import type { FavoritesState } from '../hooks/useFavorites'
import type { Game } from '../types/game'

interface SearchPageProps {
  favorites: FavoritesState
}

type Status = 'idle' | 'loading' | 'success' | 'error'

export function SearchPage({ favorites }: SearchPageProps) {
  const [query, setQuery] = useState('')
  const [lastSearch, setLastSearch] = useState('')
  const [results, setResults] = useState<Game[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const term = query.trim()
    if (!term) return

    setStatus('loading')
    setError(null)
    setLastSearch(term)

    try {
      setResults(await searchGames(term))
      setStatus('success')
    } catch (err) {
      setError(getErrorMessage(err))
      setStatus('error')
    }
  }

  return (
    <>
      <section className="hero">
        <h1 className="hero__title">
          Encontre seu próximo <span className="gradient-text">jogo</span>
        </h1>
        <p className="hero__subtitle">Busque pelo nome e guarde seus favoritos na sua lista.</p>

        <form className="search" onSubmit={handleSubmit} role="search">
          <label htmlFor="search-input" className="sr-only">
            Nome do jogo
          </label>
          <input
            id="search-input"
            className="search__input"
            type="search"
            placeholder="Ex.: Elden Ring, Hades, Celeste…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          <button className="btn" type="submit" disabled={status === 'loading' || !query.trim()}>
            {status === 'loading' ? 'Buscando…' : 'Buscar'}
          </button>
        </form>
      </section>

      {favorites.error && (
        <div className="alert" role="alert">
          {favorites.error}
        </div>
      )}

      {status === 'idle' && (
        <StateMessage icon="🔎" title="Comece sua busca">
          Digite o nome de um jogo acima para ver os resultados.
        </StateMessage>
      )}

      {status === 'loading' && <SkeletonGrid />}

      {status === 'error' && (
        <StateMessage icon="⚠️" title="Não deu certo" tone="error">
          {error}
        </StateMessage>
      )}

      {status === 'success' && results.length === 0 && (
        <StateMessage icon="👾" title="Nenhum jogo encontrado">
          Não achei nada para “{lastSearch}”. Tente outro nome ou outra grafia.
        </StateMessage>
      )}

      {status === 'success' && results.length > 0 && (
        <section aria-labelledby="results-title">
          <h2 id="results-title" className="section-title">
            {results.length} {results.length === 1 ? 'resultado' : 'resultados'} para “{lastSearch}”
          </h2>
          <div className="grid">
            {results.map((game) => (
              <GameCard
                key={game.id || game.name}
                game={game}
                isFavorite={favorites.favoriteIds.has(game.id)}
                busy={favorites.busyIds.has(game.id)}
                onToggleFavorite={favorites.toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
