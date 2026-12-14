import { useCallback, useEffect, useMemo, useState } from 'react'
import { addFavorite, listFavorites, removeFavorite } from '../api/games'
import { getErrorMessage } from '../api/http'
import type { Game } from '../types/game'

export function useFavorites() {
  const [favorites, setFavorites] = useState<Game[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // ids com requisição em andamento (para desabilitar o botão e evitar duplo clique)
  const [busyIds, setBusyIds] = useState<Set<string>>(new Set())

  // Carrega os favoritos uma vez, quando o app abre.
  useEffect(() => {
    let cancelled = false

    listFavorites()
      .then((list) => {
        if (!cancelled) setFavorites(list)
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(getErrorMessage(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const favoriteIds = useMemo(() => new Set(favorites.map((game) => game.id)), [favorites])

  // Favorita se ainda não é favorito; remove se já é.
  const toggleFavorite = useCallback(
    async (game: Game) => {
      if (!game.id) {
        setError('Esse jogo veio sem id da API, então não dá para favoritar. Confira o mapper.')
        return
      }

      setBusyIds((prev) => new Set(prev).add(game.id))
      setError(null)

      try {
        if (favoriteIds.has(game.id)) {
          await removeFavorite(game.id)
          setFavorites((prev) => prev.filter((item) => item.id !== game.id))
        } else {
          await addFavorite(game)
          setFavorites((prev) => [...prev, game])
        }
      } catch (err) {
        setError(getErrorMessage(err))
      } finally {
        setBusyIds((prev) => {
          const next = new Set(prev)
          next.delete(game.id)
          return next
        })
      }
    },
    [favoriteIds],
  )

  return { favorites, favoriteIds, busyIds, loading, error, toggleFavorite }
}

export type FavoritesState = ReturnType<typeof useFavorites>
