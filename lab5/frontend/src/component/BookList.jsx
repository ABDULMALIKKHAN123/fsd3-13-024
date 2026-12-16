import { books } from "../data.js";
import Book from "./Book.jsx";

const BookList = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((item, index) => (
          <li 
            key={item.id || index} 
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
          >
            <Book {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BookList;