"use client";
import Link from "next/link";

export default function SellerNavbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white py-5 px-6 shadow-lg sticky top-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        {/* Navigation Links Centered */}
        <div className="flex items-center gap-10">
          <Link
            href="/Seller/dashboard"
            className="text-lg font-semibold text-gray-200 hover:text-white hover:underline underline-offset-4 transition-colors duration-200"
          >
            Dashboard
          </Link>
          <Link
            href="/Seller/products"
            className="text-lg font-semibold text-gray-200 hover:text-white hover:underline underline-offset-4 transition-colors duration-200"
          >
            Products
          </Link>
          <Link
            href="/Seller/orders"
            className="text-lg font-semibold text-gray-200 hover:text-white hover:underline underline-offset-4 transition-colors duration-200"
          >
            Orders
          </Link>
          <Link
            href={"/Seller/deleteprofile/${seller.id}"}
            className="text-lg font-semibold text-gray-200 hover:text-white hover:underline underline-offset-4 transition-colors duration-200"
          >
            Settings
          </Link>
        </div>
      </div>
    </nav>
  );
}