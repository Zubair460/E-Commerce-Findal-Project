
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CartIcon({ quantity = 0 }) {

  return (
    <Link
      to="/cart"
      className="relative flex items-center gap-2 text-gray-700 hover:text-blue-600 transition duration-300"
    >

      {/* Shopping Cart Icon */}
      <ShoppingCart
        size={25}
        strokeWidth={1.8}
      />

      {/* Cart Label */}
      <span className="hidden lg:block font-semibold">
        Cart
      </span>

      {/* Quantity Badge */}
      {quantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
          {quantity > 99 ? '99+' : quantity}
        </span>
      )}

    </Link>
  );
}
