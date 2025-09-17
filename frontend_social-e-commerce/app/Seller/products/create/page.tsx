"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const categories = ["smartphone", "books", "gadgets", "laptop"];

export default function CreateProduct() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    stock: "",
    inStock: false,
    image: null as File | null,
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setForm((prev) => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const validate = () => {
    if (!form.title.trim()) return "Title is required";
    if (!form.category || !categories.includes(form.category))
      return "Category must be smartphone, books, gadgets, or laptop";
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
      return "Valid price is required";
    return "";
  };

  const handleAdd = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const token = localStorage.getItem("token");
    const sellerId = localStorage.getItem("sellerId");

    if (!token || !sellerId) {
      setError("You must be logged in to add a product");
      return;
    }

    try {
      const data = new FormData();
      data.append("title", form.title);
      if (form.description) data.append("description", form.description);
      data.append("category", form.category);
      data.append("price", form.price);
      if (form.stock) data.append("stock", form.stock);
      data.append("inStock", String(form.inStock));
      if (form.image) data.append("image", form.image);

      const res = await axios.post("http://localhost:3333/product/create", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccess("✅ Product created successfully!");
      setError("");
      console.log("Response:", res.data);

      // Reset form
      setForm({
        title: "",
        description: "",
        category: "",
        price: "",
        stock: "",
        inStock: false,
        image: null,
      });
    } catch (err: any) {
      setError(err.response?.data?.message || "❌ Something went wrong");
      setSuccess("");
    }
  };

  const handleCancel = () => {
    router.push("/seller/products"); // Navigate back to seller/products page
  };

  return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
  <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
    <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Create New Product</h2>

    {error && (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-6">
        {error}
      </div>
    )}
    {success && (
      <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md mb-6">
        {success}
      </div>
    )}

    <form className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
          Product Title
        </label>
        <input
          id="title"
          name="title"
          placeholder="Enter product title"
          value={form.title}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          required={false}
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <input
          id="description"
          name="description"
          placeholder="Enter product description"
          value={form.description}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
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
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          required={false}
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Price */}
      <div>
        <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
          Price
        </label>
        <input
          id="price"
          name="price"
          placeholder="Enter price (e.g., 29.99)"
          value={form.price}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          required={false}
        />
      </div>

      {/* Stock */}
      <div>
        <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
          Stock (Optional)
        </label>
        <input
          id="stock"
          name="stock"
          placeholder="Enter stock quantity"
          value={form.stock}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200"
          required={false}
        />
      </div>

      {/* In Stock Checkbox */}
      <label className="flex items-center space-x-3">
        <input
          type="checkbox"
          name="inStock"
          checked={form.inStock}
          onChange={handleChange}
          className="h-5 w-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
          required={false}
        />
        <span className="text-sm font-medium text-gray-700">In Stock</span>
      </label>

      {/* Image Upload */}
      <div>
        <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">
          Product Image
        </label>
        <input
          id="image"
          type="file"
          name="image"
          onChange={handleFileChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
          required={false}
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-4 mt-6">
        <button
          type="button"
          onClick={() => router.push("/Seller/products")}
          className="px-5 py-2.5 rounded-full bg-gray-200 text-gray-800 text-sm font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleAdd}
          className="px-5 py-2.5 rounded-full bg-green-600 text-white text-sm font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200"
        >
          Add Product
        </button>
      </div>
    </form>
  </div>
    </div>
  );
}
