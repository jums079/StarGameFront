import type { Game } from '../types/game'

interface GameCardProps {
    game: Game
    isFavorite: boolean
    busy: boolean
    onToggleFavorite: (game: Game) => void
}

function formatRating(rating: number): string {
    return Number.isInteger(rating) ? String(rating) : rating.toFixed(1)
}

function HeartIcon({ filled }: { filled: boolean }) {
    return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
                d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.3 5c1.9 0 3.5 1 4.4 2.4h2.6C14.2 6 15.8 5 17.7 5 21 5 23.1 8.4 21.6 11.8 19.5 16.4 12 21 12 21z"
                fill={filled ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function GameCard({ game, isFavorite, busy, onToggleFavorite }: GameCardProps) {
    return (
        <article className="card">
            <div className="card__media">
                {game.imageUrl ? (
                    <img src={game.imageUrl} alt={`Capa de ${game.name}`} loading="lazy" />
                ) : (
                    <div className="card__placeholder" aria-hidden="true">
                        🎮
                    </div>
                )}

                {game.rating !== undefined && game.rating > 0 && (
                    <span className="badge">★ {formatRating(game.rating)}</span>
                )}

                <button
                    type="button"
                    className={`fav${isFavorite ? ' fav--active' : ''}`}
                    onClick={() => onToggleFavorite(game)}
                    disabled={busy}
                    aria-pressed={isFavorite}
                    aria-label={isFavorite ? `Remover ${game.name} dos favoritos` : `Favoritar ${game.name}`}
                >
                    <HeartIcon filled={isFavorite} />
                </button>
            </div>

            <div className="card__body">
                <h3 className="card__title" title={game.name}>
                    {game.name}
                </h3>
            </div>
        </article>
    )
}