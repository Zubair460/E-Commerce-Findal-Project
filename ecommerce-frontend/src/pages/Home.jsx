
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../features/auth/products/productsSlice';
import { addToCart } from '../features/auth/cart/cartSlice';

export default function Home() {

  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );


  // Fetch products
  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [products.length]);

  // Show only 3 products
  const featuredProducts = products.slice(0, 3);

  // Add to Cart
  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };
  

  return (
    <div className="w-full bg-white text-slate-800">

      {/* ================= HERO SECTION ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950 px-6 py-24 md:py-32">

        {/* Background Decorations */}
        <div className="absolute -top-24 -right-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>

        <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">

          <span className="inline-block bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-[3px] px-5 py-2 rounded-full mb-8">
            Welcome to Shop Ease
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight mb-7">

            Discover Your Style.

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Shop Your Favorites.
            </span>

          </h1>

          <p className="max-w-2xl mx-auto text-slate-300 text-base md:text-lg leading-8 mb-10">
            Explore our exclusive collection of quality products
            at amazing prices. Find everything you love and enjoy
            a simple and convenient shopping experience.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <Link
              to="/products"
              className="bg-blue-600 hover:bg-blue-500 text-white px-9 py-4 rounded-xl font-bold shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1"
            >
              Shop Collection →
            </Link>

            <a
              href="#featured"
              className="border border-white/30 hover:bg-white/10 text-white px-9 py-4 rounded-xl font-semibold transition-all duration-300"
            >
              Explore Products
            </a>

          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 text-sm text-slate-300">

            <div>
              <p className="text-2xl font-bold text-white">Quality</p>
              <p>Products</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Great</p>
              <p>Prices</p>
            </div>

            <div>
              <p className="text-2xl font-bold text-white">Easy</p>
              <p>Shopping</p>
            </div>

          </div>

        </div>
      </section>


      {/* ================= FEATURED PRODUCTS ================= */}

      <section
        id="featured"
        className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-24"
      >

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12">

          <div>

            <span className="text-blue-600 font-bold text-sm uppercase tracking-[3px]">
              Our Collection
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
              Featured Products
            </h2>

            <p className="text-slate-500 mt-3">
              Discover products selected just for you.
            </p>

          </div>

          <Link
            to="/products"
            className="text-blue-600 hover:text-blue-800 font-bold transition"
          >
            View All Products →
          </Link>

        </div>


        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-5 rounded-xl text-center">
            {error}
          </div>
        )}


        {/* Loading Skeleton */}
        {loading ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {[1, 2, 3].map((item) => (

              <div
                key={item}
                className="border border-slate-200 rounded-2xl p-5 animate-pulse"
              >

                <div className="bg-slate-200 h-64 rounded-xl mb-5"></div>

                <div className="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>

                <div className="h-6 bg-slate-200 rounded w-3/4 mb-4"></div>

                <div className="h-4 bg-slate-200 rounded w-1/2 mb-5"></div>

                <div className="h-11 bg-slate-200 rounded-xl"></div>

              </div>

            ))}

          </div>

        ) : (

          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {featuredProducts.map((product) => (

              <div
                key={product.id}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
              >

                {/* Product Image */}
                <div className="relative bg-slate-50 h-72 flex items-center justify-center p-7 overflow-hidden">

                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full z-10">
                    {product.category}
                  </span>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />

                </div>


                {/* Product Information */}
                <div className="p-6 flex flex-col flex-1">

                  <div className="flex items-center justify-between mb-3">

                    <span className="text-amber-500 font-semibold text-sm">
                      ★ {product.rating?.stars ?? 'New'}

                      <span className="text-slate-400 font-normal ml-1">
                        ({product.rating?.count ?? 0})
                      </span>
                    </span>

                    <span className="text-xs text-slate-400 font-medium">
                      {product.subCategory}
                    </span>

                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-slate-500 text-sm leading-6 mb-6 line-clamp-2">
                    {product.description}
                  </p>


                  {/* Price and Button */}
                  <div className="mt-auto pt-5 border-t border-slate-100 flex items-center justify-between gap-3">

                    <div>

                      <p className="text-xs text-slate-400 mb-1">
                        Price
                      </p>

                      <p className="text-xl font-extrabold text-slate-900">
                        Rs. {(product.priceCents / 100).toFixed(2)}
                      </p>

                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white px-5 py-3 rounded-xl text-sm font-bold shadow-md shadow-blue-600/20 transition-all cursor-pointer"
                    >
                      Add to Cart
                    </button>

                  </div>

                </div>

              </div>

            ))}

            {!error && featuredProducts.length === 0 && (

              <div className="col-span-full text-center py-16 bg-slate-50 rounded-2xl">
                <h3 className="text-xl font-bold text-slate-700">
                  No Products Available
                </h3>
                <p className="text-slate-500 mt-2">
                  Please check back later.
                </p>
              </div>

            )}

          </div>

        )}

      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-slate-50 border-y border-slate-200 px-5 sm:px-8 py-20">

        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-14">

            <span className="text-blue-600 text-sm font-bold uppercase tracking-[3px]">
              Our Advantages
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 mb-4">
              Why Choose Shop Ease?
            </h2>

            <p className="text-slate-500 leading-7">
              We make online shopping simple, convenient,
              and enjoyable with quality products and
              affordable prices.
            </p>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div className="bg-white p-9 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-6">
                ✨
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Quality Products
              </h3>

              <p className="text-slate-500 leading-7">
                Discover carefully selected products that
                bring quality and value to your everyday life.
              </p>

            </div>


            {/* Card 2 */}
            <div className="bg-white p-9 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-3xl mb-6">
                🏷️
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Affordable Prices
              </h3>

              <p className="text-slate-500 leading-7">
                Enjoy amazing products at reasonable prices
                and get great value with every purchase.
              </p>

            </div>


            {/* Card 3 */}
            <div className="bg-white p-9 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center text-3xl mb-6">
                ⚡
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Easy Shopping
              </h3>

              <p className="text-slate-500 leading-7">
                Enjoy a smooth shopping experience with
                simple navigation and convenient ordering.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= BOTTOM CALL TO ACTION ================= */}

      <section className="px-5 py-20 bg-white">

        <div className="max-w-5xl mx-auto text-center bg-gradient-to-r from-blue-700 to-indigo-700 rounded-3xl px-6 py-16 md:py-20 shadow-xl shadow-blue-900/10">

          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-5">
            Ready to Find Your Favorites?
          </h2>

          <p className="text-blue-100 max-w-xl mx-auto leading-7 mb-8">
            Explore our collection and discover products
            you'll love. Your next favorite purchase is waiting!
          </p>

          <Link
            to="/products"
            className="inline-block bg-white text-blue-700 hover:bg-blue-50 px-9 py-4 rounded-xl font-bold transition-all duration-300 hover:-translate-y-1"
          >
            Start Shopping →
          </Link>

        </div>

      </section>

    </div>
  );
}
