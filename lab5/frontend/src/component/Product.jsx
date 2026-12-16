import React from 'react';

const Product = ({ price, thumbnail, rating, title }) => {
  return (
    <div className="max-w-xs rounded-xl overflow-hidden shadow-md bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <img
        src={thumbnail}
        alt={title}
        className="w-full h-56 object-cover bg-gray-100"
      />

      <div className="p-4">
        <h2 className="text-lg font-bold text-gray-900 truncate">
          {title}
        </h2>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-semibold text-indigo-600">
            ${price}
          </span>

          <span className="text-sm font-medium text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
            ★ {rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Product;