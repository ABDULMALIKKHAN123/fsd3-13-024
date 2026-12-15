import { books } from '../data.js';
import Book from './Book.jsx';

const BookList = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((book) => (
          <Book key={book.name} {...book} />
        ))}
      </div>
    </section>
  );
};

export default BookList;
