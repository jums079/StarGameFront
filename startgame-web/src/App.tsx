import { Link, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { StateMessage } from './components/StateMessage'
import { useFavorites } from './hooks/useFavorites'
import { FavoritesPage } from './pages/FavoritesPage'
import { SearchPage } from './pages/SearchPage'

export default function App() {
  // O estado dos favoritos mora aqui no topo para ser compartilhado:
  // a Navbar mostra a contagem, a busca mostra o coração preenchido
  // e a página de favoritos lista tudo. Só uma chamada à API.
  const favorites = useFavorites()

  return (
    <div className="app">
      <Navbar favoritesCount={favorites.favorites.length} />

      <main className="container">
        <Routes>
          <Route path="/" element={<SearchPage favorites={favorites} />} />
          <Route path="/favoritos" element={<FavoritesPage favorites={favorites} />} />
          <Route
            path="*"
            element={
              <StateMessage
                icon="🕹️"
                title="Página não encontrada"
                action={
                  <Link className="btn" to="/">
                    Voltar para a busca
                  </Link>
                }
              >
                Esse caminho não existe no StartGame.
              </StateMessage>
            }
          />
        </Routes>
      </main>

      <footer className="footer">StartGame · feito com React + ASP.NET</footer>
    </div>
  )
}
