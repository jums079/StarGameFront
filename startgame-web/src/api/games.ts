import type { Game } from '../types/game'
import { http } from './http'
import { extractList, toGame } from './mappers'

// GET /api/games/{nomeDoJogo}
export async function searchGames(name: string): Promise<Game[]> {
  const { data } = await http.get<unknown>(`/games/${encodeURIComponent(name.trim())}`)
  return extractList(data).map(toGame)
}

// GET /api/games/favorites
export async function listFavorites(): Promise<Game[]> {
  const { data } = await http.get<unknown>('/games/favorites')
  return extractList(data).map(toGame)
}

// POST /api/games/favorites
export async function addFavorite(game: Game): Promise<void> {
  await http.post('/games/favorites', buildAddFavoriteBody(game))
}

// DELETE /api/games/favorites/{gameId}
export async function removeFavorite(gameId: string): Promise<void> {
  await http.delete(`/games/favorites/${encodeURIComponent(gameId)}`)
}

// Espelha o AddFavoriteRequest do C#:
//   int GameId, string GameName, [background_image] string GameImage, decimal GameRating
// O JSON do ASP.NET não diferencia maiúsculas de minúsculas ao ler,
// mas "background_image" precisa ter exatamente esse nome (JsonPropertyName).
function buildAddFavoriteBody(game: Game) {
  return {
    gameId: Number(game.id),
    gameName: game.name,
    background_image: game.imageUrl ?? '',
    gameRating: game.rating ?? 0,
  }
}