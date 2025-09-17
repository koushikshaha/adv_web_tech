"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";

interface Seller {
  id: number;
  name: string;
  age: string;
  email: string;
  nidNumber: string;
  nidImage?: string | File;
  status: string;
}

export default function EditSellerProfile() {
  const router = useRouter();
  const params = useParams();
  const sellerId = params?.id as string;

  const [formData, setFormData] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState<string>(""); // always empty

  useEffect(() => {
    const fetchSeller = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          router.push("/login");
          return;
        }

        const res = await axios.get(
          `http://localhost:3333/Seller/getSellerById/${sellerId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setFormData(res.data.data ?? res.data);
      } catch (err) {
        console.error("Failed to load seller details", err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    if (sellerId) fetchSeller();
  }, [sellerId, router]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!formData) return;
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      if (!formData) return;

      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("status", formData.status);
      if (password.trim()) formDataToSend.append("password", password);
      if (file) formDataToSend.append("nidImage", file);

      await axios.patch(
        `http://localhost:3333/Seller/updateSeller/${sellerId}`,
        formDataToSend,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Profile updated successfully!");
      router.push("/Seller/dashboard");
    } catch (err) {
      console.error("Update failed", err);
      alert("Failed to update profile");
    }
  };

  if (loading) return <p>Loading seller data...</p>;
  if (!formData) return <p>No seller data found</p>;

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
  <div className="max-w-lg w-full bg-white shadow-xl rounded-xl p-8">
    <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">Edit Your Profile</h1>
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
          placeholder="Enter your name"
          required={false}
        />
      </div>

      {/* Age */}
      <div>
        <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-1">
          Age
        </label>
        <input
          id="age"
          type="number"
          name="age"
          value={formData.age}
          disabled
          className="w-full px-4 py-2 border border-gray-200 rounded-md bg-gray-100 text-gray-500 cursor-not-allowed"
          required={false}
        />
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          disabled
          className="w-full px-4 py-2 border border-gray-200 rounded-md bg-gray-100 text-gray-500 cursor-not-allowed"
          required={false}
        />
      </div>

      {/* NID Number */}
      <div>
        <label htmlFor="nidNumber" className="block text-sm font-medium text-gray-700 mb-1">
          NID Number
        </label>
        <input
          id="nidNumber"
          type="text"
          name="nidNumber"
          value={formData.nidNumber}
          disabled
          className="w-full px-4 py-2 border border-gray-200 rounded-md bg-gray-100 text-gray-500 cursor-not-allowed"
          required={false}
        />
      </div>

      {/* Password */}
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          New Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
          placeholder="Enter new password"
          required={false}
        />
      </div>

      {/* Status */}
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
          Status
        </label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* NID Image Upload */}
      <div>
        <label htmlFor="nidImage" className="block text-sm font-medium text-gray-700 mb-1">
          NID Image
        </label>
        {formData.nidImage && !file && (
          <img
            src={formData.nidImage}
            alt="NID Preview"
            className="w-40 h-40 object-cover rounded-md mb-3 border border-gray-200"
          />
        )}
        <input
          id="nidImage"
          type="file"
          onChange={handleFileChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
          required={false}
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-between gap-4 mt-6">
        <button
          type="button"
          onClick={() => router.push("/Seller/dashboard")}
          className="flex-1 px-5 py-2.5 rounded-full bg-gray-200 text-gray-800 text-sm font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200"
        >
          Back
        </button>
        <button
          type="submit"
          className="flex-1 px-5 py-2.5 rounded-full bg-purple-600 text-white text-sm font-medium hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200"
        >
          Update
        </button>
      </div>
    </form>
  </div>
    </div>
  );
}
