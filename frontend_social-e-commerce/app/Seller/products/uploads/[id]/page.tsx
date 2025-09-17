"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface Product {
  id: number;
  title: string;
  category: string;
  stock?: number;
  price: number;
  image?: string;
}

interface Params {
  params: Promise<{ id: string }>; // Next.js 15 -> Promise
}

export default function UpdateProductPage({ params }: Params) {
  const router = useRouter();
  const { id: productId } = use(params); // ✅ unwrap params

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: "",
    category: "",
    stock: 0,
    price: 0,
  });
  const [image, setImage] = useState<File | null>(null);

  // Fetch product by ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/login");
          return;
        }

        const res = await axios.get(
          `http://localhost:3333/product/${productId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setProduct(res.data);
        setForm({
          title: res.data.title,
          category: res.data.category,
          stock: res.data.stock ?? 0,
          price: res.data.price,
        });
      } catch (err) {
        console.error("Failed to fetch product", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId, router]);

  // Handle form field changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setImage(e.target.files[0]);
    }
  };

  // PATCH request to update product
  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("category", form.category);
      formData.append("stock", form.stock.toString());
      formData.append("price", form.price.toString());
      if (image) formData.append("image", image);

      await axios.patch(
        `http://localhost:3333/product/update/${productId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Product updated successfully!");
      router.push("/Seller/products");
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update product.");
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-gray-600 text-lg font-medium animate-pulse">
        Loading product...
      </div>
    </div>
  );
  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-gray-600 text-lg font-medium">
        Product not found
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Update Product</h2>
        <form className="space-y-6">
          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
              Product Title
            </label>
            <input
              id="title"
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 bg-gray-50"
              placeholder="Enter product title"
              required={false}
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 bg-gray-50"
              required={false}
            >
              <option value="">Select Category</option>
              <option value="smartphone">Smartphone</option>
              <option value="books">Books</option>
              <option value="gadgets">Gadgets</option>
              <option value="laptop">Laptop</option>
            </select>
          </div>

          {/* Stock */}
          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
              Stock
            </label>
            <input
              id="stock"
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 bg-gray-50"
              placeholder="Enter stock quantity"
              required={false}
            />
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
              Price
            </label>
            <input
              id="price"
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 bg-gray-50"
              placeholder="Enter price (e.g., 29.99)"
              required={false}
            />
          </div>

          {/* Image preview & upload */}
          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
              Product Image
            </label>
            {product.image && !image && (
              <img
                src={product.image}
                alt={product.title || "Product preview"}
                className="w-48 h-48 object-cover rounded-lg border border-gray-200 mb-4 shadow-sm"
              />
            )}
            {image && (
              <img
                src={URL.createObjectURL(image)}
                alt="New preview"
                className="w-48 h-48 object-cover rounded-lg border border-gray-200 mb-4 shadow-sm"
              />
            )}
            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 bg-gray-50"
              required={false}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={() => router.push("/Seller/products")}
              className="px-6 py-2.5 rounded-full bg-gray-200 text-gray-800 text-sm font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200 hover:shadow-md"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleUpdate}
              className="px-6 py-2.5 rounded-full bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200 hover:shadow-md"
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}