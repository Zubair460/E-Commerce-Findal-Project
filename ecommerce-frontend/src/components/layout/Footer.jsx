// import React from 'react';
// import {
//   Mail,
//   Phone,
//   MapPin,
//   Send,
//   Instagram,
//   Facebook,
//   Youtube,
// } from 'lucide-react';

// export default function Footer() {
//   return (
//     <footer className="bg-slate-900 text-slate-300 mt-16">
//       <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
//         {/* Brand & Contact Info */}
//         <div className="space-y-4">
//           <h2 className="text-xl font-bold text-white">YourStore</h2>
//           <p className="text-sm text-slate-400">
//             Quality products delivered straight to your doorstep.
//           </p>
//           <ul className="space-y-2.5 text-sm">
//             <li className="flex items-center gap-2.5">
//               <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
//               <span>Main Boulevard, Lahore, Pakistan</span>
//             </li>
//             <li className="flex items-center gap-2.5">
//               <Phone className="w-4 h-4 text-indigo-400 shrink-0" />
//               <span>+92 300 0000000</span>
//             </li>
//             <li className="flex items-center gap-2.5">
//               <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
//               <span>support@yourstore.com</span>
//             </li>
//           </ul>
//         </div>

//         {/* Quick Links */}
//         <div className="space-y-4">
//           <h3 className="text-base font-semibold text-white">Customer Care</h3>
//           <ul className="space-y-2 text-sm">
//             <li><a href="/shop" className="hover:text-white transition">Shop All</a></li>
//             <li><a href="/orders" className="hover:text-white transition">Track Order</a></li>
//             <li><a href="/returns" className="hover:text-white transition">Returns & Refunds</a></li>
//             <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
//           </ul>
//         </div>

//         {/* Newsletter & Socials */}
//         <div className="space-y-4">
//           <h3 className="text-base font-semibold text-white">Stay Updated</h3>
//           <p className="text-sm text-slate-400">
//             Subscribe for exclusive offers and new arrivals.
//           </p>
//           <form
//             onSubmit={(e) => e.preventDefault()}
//             className="flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700"
//           >
//             <input
//               type="email"
//               placeholder="Enter your email"
//               className="bg-transparent text-sm text-white px-3 py-2 w-full focus:outline-none"
//             />
//             <button
//               type="submit"
//               aria-label="Subscribe"
//               className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-md transition"
//             >
//               <Send className="w-4 h-4" />
//             </button>
//           </form>

//           <div className="flex items-center gap-4 pt-2">
//             <a href="#" aria-label="Instagram" className="hover:text-white transition">
//               <Instagram className="w-5 h-5" />
//             </a>
//             <a href="#" aria-label="Facebook" className="hover:text-white transition">
//               <Facebook className="w-5 h-5" />
//             </a>
//             <a href="#" aria-label="YouTube" className="hover:text-white transition">
//               <Youtube className="w-5 h-5" />
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
//         © {new Date().getFullYear()} YourStore. All rights reserved.
//       </div>
//     </footer>
//   );
// }
