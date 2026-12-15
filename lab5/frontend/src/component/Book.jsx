const Book = ({ name, price, rating, image }) => {
  const placeholder = `https://placehold.co/320x420/171717/ffffff?text=${encodeURIComponent(name)}`;

  return (
    <article className="group flex w-full max-w-[320px] flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-[3/4] w-full overflow-hidden bg-neutral-900">
        <img
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          src={image}
          alt={name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = placeholder;
          }}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <h3 className="line-clamp-2 text-base font-semibold leading-snug text-neutral-900">
          {name}
        </h3>

        <div className="flex items-center justify-between pt-1">
          <p
            className="inline-flex items-center gap-1 text-sm font-medium text-amber-600"
            aria-label={`Rating ${rating} out of 5`}
          >
            <span aria-hidden="true" className="text-base leading-none text-amber-500">
              ★
            </span>
            <span>{rating}</span>
          </p>

          <p className="text-base font-bold tabular-nums text-neutral-900">
            ${price.toFixed(2)}
          </p>
        </div>
      </div>
    </article>
  );
};

export default Book;
