import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustBadges from '../components/home/TrustBadges';
import ProductCard from '../components/home/ProductCard';
import Footer from '../components/layout/Footer';

const sampleProducts = [
  {
    id: 1,
    name: 'Minimalist Leather Backpack',
    category: 'Bags',
    price: 4500,
    rating: 4.8,
    reviews: 124,
    image: 'https://unsplash.com',
  },
  {
    id: 2,
    name: 'Wireless Noise-Canceling Headphones',
    category: 'Electronics',
    price: 8900,
    rating: 4.6,
    reviews: 89,
    image: 'https://unsplash.com',
  },
  {
    id: 3,
    name: 'Classic Chronograph Watch',
    category: 'Accessories',
    price: 6200,
    rating: 4.9,
    reviews: 210,
    image: 'https://unsplash.com',
  },
  {
    id: 4,
    name: 'Running Sneakers',
    category: 'Footwear',
    price: 5400,
    rating: 4.7,
    reviews: 65,
    image: 'https://unsplash.com',
  },
];

export default function HomePage() {
  const handleAddToCart = (product) => {
    // Dispatch your Redux addToCart action here
    console.log('Added to cart:', product);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* <Navbar /> */}

      <main className="flex-grow">
        <HeroSection />
        <TrustBadges />

        <section className="max-w-7xl mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sampleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
