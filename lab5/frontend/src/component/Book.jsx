function Book(props) {
  return (
    <div className="flex flex-col h-full">
      <div className="aspect-[2/3] w-full overflow-hidden bg-gray-100">
        <img
          src={props.image}
          alt={props.name}
          className="h-full w-full object-cover object-center transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <h1 className="text-lg font-semibold text-gray-900 line-clamp-2">
          {props.name}
        </h1>

        <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
          <h2 className="text-base font-bold text-indigo-600">
            {props.price}
          </h2>
          <h2 className="inline-flex items-center rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 ring-1 ring-inset ring-amber-600/20">
            ★ {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;