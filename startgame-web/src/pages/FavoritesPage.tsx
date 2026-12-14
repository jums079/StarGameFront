import { Link } from 'react-router-dom'
import { GameCard } from '../components/GameCard'
import { SkeletonGrid } from '../components/SkeletonGrid'
import { StateMessage } from '../components/StateMessage'
import type { FavoritesState } from '../hooks/useFavorites'

interface FavoritesPageProps {
  favorites: FavoritesState
}

export function FavoritesPage({ favorites }: FavoritesPageProps) {
  const { favorites: games, loading, error, busyIds, toggleFavorite } = favorites

  return (
    <>
      <section className="page-header">
        <h1 className="page-header__title">
          Meus <span className="gradient-text">favoritos</span>
        </h1>
        {!loading && games.length > 0 && (
          <p className="page-header__count">
            {games.length} {games.length === 1 ? 'jogo' : 'jogos'} na sua lista
          </p>
        )}
      </section>

      {error && (
        <div className="alert" role="alert">
          {error}
        </div>
      )}

      {loading && <SkeletonGrid count={4} />}

      {!loading && games.length === 0 && !error && (
        <StateMessage
          icon="💜"
          title="Sua lista está vazia"
          action={
            <Link className="btn" to="/">
              Buscar jogos
            </Link>
          }
        >
          Favorite jogos na busca e eles aparecem aqui.
        </StateMessage>
      )}

      {!loading && games.length > 0 && (
        <div className="grid">
          {games.map((game) => (
            <GameCard
              key={game.id || game.name}
              game={game}
              isFavorite
              busy={busyIds.has(game.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </>
  )
}
