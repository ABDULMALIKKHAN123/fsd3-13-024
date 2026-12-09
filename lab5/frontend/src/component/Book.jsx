const Book = ({ name, price, rating, image }) => {
  const placeholder = `https://placehold.co/320x420/171717/ffffff?text=${encodeURIComponent(name)}`

  return (
    <article className="book-card">
      <img
        className="book-cover"
        src={image}
        alt={name}
        onError={(event) => {
          event.currentTarget.onerror = null
          event.currentTarget.src = placeholder
        }}
      />
      <div className="book-details">
        <h3>{name}</h3>
        <p className="book-rating" aria-label={`Rating ${rating} out of 5`}>
          <span aria-hidden="true">★</span> {rating}
        </p>
        <p className="book-price">${price.toFixed(2)}</p>
      </div>
    </article>
  )
}

export default Book
