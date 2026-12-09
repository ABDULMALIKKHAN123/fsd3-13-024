import { books } from '../data.js'
import Book from './Book.jsx'

const BookList = () => {
  return (
    <>
      <div className="book-grid">
        {books.map((book) => (
          <Book key={book.name} {...book} />
        ))}
      </div>
    </>
  )
}

export default BookList

