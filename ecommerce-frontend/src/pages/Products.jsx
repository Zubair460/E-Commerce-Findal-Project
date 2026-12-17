
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';

import { fetchProducts } from '../features/auth/products/productsSlice';
import { addToCart } from '../features/auth/cart/cartSlice';

import Cart from './cart/Cart';
import Modal from '../components/common/Modal';

export default function Products() {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Add Product to Cart
  const handleAddToCart = (product) => {
    dispatch(
      addToCart({
        ...product,
        title: product.name,
        price: product.priceCents / 100,
      })
    );

    toast.success(`${product.name} added to cart!`, {
      position: 'top-right',
      autoClose: 2500,
      theme: 'colored',
    });
  };

  // View Product Details
  const handleViewDetails = (product) => {
    setSelectedProduct(product);

    toast.info('Viewing product details!', {
      position: 'top-right',
      autoClose: 2000,
      theme: 'colored',
    });
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-xl">
        Loading Products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-500">
        {error}
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-5 py-12">

      <h1 className="text-3xl font-bold text-center mb-10">
        Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">

        {products?.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-5 border flex flex-col justify-between"
          >
            <div>

              <div className="h-48 flex items-center justify-center mb-5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <h2 className="font-semibold text-gray-800 line-clamp-2 h-12">
                {product.name}
              </h2>

              <p className="text-sm text-gray-500 capitalize mt-2">
                {product.category} • {product.subCategory}
              </p>

              <div className="flex justify-between items-center mt-4">

                <span className="text-xl font-bold text-blue-600">
                  ${(product.priceCents / 100).toFixed(2)}
                </span>

                <span className="text-sm text-yellow-500">
                  ★ {product.rating?.stars} ({product.rating?.count})
                </span>

              </div>

            </div>

            {/* Product Buttons */}
            <div className="flex flex-col gap-2 mt-5">

              <button
                onClick={() => handleAddToCart(product)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition cursor-pointer"
              >
                Add to Cart
              </button>

              <button
                onClick={() => handleViewDetails(product)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition cursor-pointer"
              >
                View Details
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* Reusable Modal Component */}
      <Modal
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
      >

        {selectedProduct && (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">

            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl p-4">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div>

              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {selectedProduct.category} • {selectedProduct.subCategory}
              </span>

              <h2 className="text-2xl font-bold text-gray-900 mt-1">
                {selectedProduct.name}
              </h2>

              <div className="flex items-center gap-3 mt-2">

                <span className="text-2xl font-bold text-blue-600">
                  ${(selectedProduct.priceCents / 100).toFixed(2)}
                </span>

                <span className="text-sm text-yellow-500 font-medium">
                  ★ {selectedProduct.rating?.stars} ({selectedProduct.rating?.count} reviews)
                </span>

              </div>

              <p className="text-gray-600 text-sm leading-relaxed mt-4">
                {selectedProduct.description}
              </p>

              {selectedProduct.keywords?.length > 0 && (

                <div className="flex flex-wrap gap-1.5 mt-4">

                  {selectedProduct.keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-full"
                    >
                      #{keyword}
                    </span>
                  ))}

                </div>

              )}

              <div className="flex gap-3 mt-6">

                <button
                  onClick={() => {
                    handleAddToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium py-2.5 rounded-lg transition cursor-pointer"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 border border-gray-300 hover:bg-gray-100 text-gray-700 rounded-lg transition cursor-pointer"
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        )}

      </Modal>

      {/* Cart Section */}
      <div className="mt-12">
        <Cart />
      </div>

    </section>
  );
}
