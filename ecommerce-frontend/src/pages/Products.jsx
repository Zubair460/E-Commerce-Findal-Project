import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/auth/products/productsSlice';
import { addToCart } from '../features/auth/cart/cartSlice';

export default function Products() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  if (loading) {
    return <div className="text-center py-20 text-xl">Loading Products...</div>;
  }

  if (error) {
    return <div className="text-center py-20 text-red-500">{error}</div>;
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-12">
      <h1 className="text-3xl font-bold text-center mb-10">Our Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
        {products?.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-5 border flex flex-col justify-between"
          >
            <div>
              {/* Product Image */}
              <div className="h-48 flex items-center justify-center mb-5">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Product Details */}
              <h2 className="font-semibold text-gray-800 line-clamp-2 h-12">
                {product.title}
              </h2>

              <p className="text-sm text-gray-500 capitalize mt-2">
                {product.category}
              </p>

              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold text-blue-600">
                  ${product.price}
                </span>
                <span className="text-sm text-yellow-500">
                  ★ {product.rating?.rate}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-2 mt-5">
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition cursor-pointer"
              >
                Add to Cart
              </button>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition cursor-pointer">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
