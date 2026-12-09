import BookList from './component/BookList.jsx'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">Developer Library</p>
        <h1>List of Books</h1>
      </header>
      <BookList />
    </main>
  )
}

export default App

