"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Image from "next/image";

interface Product {
  id: number;
  title: string;
  category: string;
  image?: string;
  stock?: number;
  price: number;
}

export default function SellerProducts() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | "">("");

  // Fetch seller products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");
        const sellerId = localStorage.getItem("sellerId");

        if (!token || !sellerId) {
          router.push("/login");
          return;
        }

        const res = await axios.get(
          `http://localhost:3333/product/seller/${sellerId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setProducts(res.data.data ?? res.data);
      } catch (err) {
        console.error("Failed to fetch products", err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [router]);

  // Global Delete function
  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:3333/product/delete/${deleteId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Remove from local products state if it exists
      setProducts(products.filter((p) => p.id !== deleteId));
      alert(`Product ID ${deleteId} deleted successfully!`);
      setShowDeleteModal(false);
      setDeleteId("");
    } catch (err) {
      console.error("Failed to delete product", err);
      alert("Failed to delete product");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-gray-600 text-lg font-medium animate-pulse">
          Loading products...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Top Buttons */}
        <div className="flex justify-start mb-8 space-x-4">
          <button
            onClick={() => router.push("/Seller/products/create")}
            className="px-5 py-2.5 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 hover:shadow-md"
          >
            + Add Product
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-5 py-2.5 bg-red-600 text-white rounded-full text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 hover:shadow-md"
          >
            Delete Product by ID
          </button>
        </div>

        {/* Delete Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm mx-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Delete Product</h2>
              <input
                type="number"
                placeholder="Enter Product ID"
                value={deleteId}
                onChange={(e) => setDeleteId(Number(e.target.value))}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-red-500 focus:border-red-500 transition duration-200 mb-6"
                required={false}
              />
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeleteId("");
                  }}
                  className="px-5 py-2.5 rounded-full bg-gray-200 text-gray-800 text-sm font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-5 py-2.5 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products Table */}
        <div className="overflow-x-auto bg-white rounded-xl shadow-lg">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100 text-gray-700 text-sm font-semibold">
              <tr>
                <th className="px-6 py-4 text-left">Product ID</th>
                <th className="px-6 py-4 text-left">Name</th>
                <th className="px-6 py-4 text-left">Category</th>
                <th className="px-6 py-4 text-left">Image</th>
                <th className="px-6 py-4 text-left">Stock</th>
                <th className="px-6 py-4 text-left">Price</th>
                <th className="px-6 py-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? (
                products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition duration-150">
                    <td className="border-t px-6 py-4 text-gray-700">{product.id}</td>
                    <td className="border-t px-6 py-4 text-gray-700">{product.title}</td>
                    <td className="border-t px-6 py-4 text-gray-700">{product.category}</td>
                    <td className="border-t px-6 py-4">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.title || "Product image"}
                          width={60}
                          height={60}
                          className="rounded-md object-cover border border-gray-200"
                        />
                      ) : (
                        <span className="text-gray-500 text-sm">No Image</span>
                      )}
                    </td>
                    <td className="border-t px-6 py-4 text-gray-700">{product.stock ?? "N/A"}</td>
                    <td className="border-t px-6 py-4 text-gray-700">${product.price}</td>
                    <td className="border-t px-6 py-4">
                      <button
                        onClick={() => router.push(`/Seller/products/uploads/${product.id}`)}
                        className="px-4 py-1.5 bg-purple-600 text-white rounded-full text-sm font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={7}
                    className="border-t px-6 py-6 text-center text-gray-500 text-sm"
                  >
                    No products found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}