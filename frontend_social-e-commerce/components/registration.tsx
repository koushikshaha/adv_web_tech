"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";

// Types
interface FormState {
  name: string;
  age: string;
  email: string;
  password: string;
  nidNumber: string;
  image: File | null;
}

interface FormErrors {
  name?: string;
  age?: string;
  email?: string;
  password?: string;
  nidNumber?: string;
  image?: string;
}

export default function Registration() {
  const [form, setForm] = useState<FormState>({
    name: "",
    age: "",
    email: "",
    password: "",
    nidNumber: "",
    image: null,
  });

  const [errors, setErrors] = useState<FormErrors>({});

  // Handle input changes
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    if (name === "image" && files) {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  // Validate form (JS only)
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!/^[A-Za-z\s]+$/.test(form.name)) {
      newErrors.name = "Name must only contain letters and spaces";
    }
    if (!form.age || isNaN(Number(form.age)) || Number(form.age) <= 0) {
      newErrors.age = "Age must be a positive number";
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!/^.*[@#$&].*$/.test(form.password) || form.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 chars and contain @, #, $, or &";
    }
    if (!/^\d{13}$|^\d{17}$/.test(form.nidNumber)) {
      newErrors.nidNumber = "NID number must be 13 or 17 digits";
    }
    if (!form.image) {
      newErrors.image = "NID image is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit handler
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("age", form.age);
      formData.append("email", form.email);
      formData.append("password", form.password);
      formData.append("nidNumber", form.nidNumber);
      if (form.image) {
        formData.append("nidImage", form.image);
      }

      const res = await axios.post(
        "http://localhost:3333/seller/createseller",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data?.success) {
        alert("Registration successful!");
        setForm({
          name: "",
          age: "",
          email: "",
          password: "",
          nidNumber: "",
          image: null,
        });
      } else {
        alert("Registration failed: " + (res.data?.message || "Unknown error"));
      }
    } catch (err: any) {
      console.error("Error:", err.response?.data || err.message);
      alert(
        "Registration failed: " +
        (err.response?.data?.message || "Unknown error")
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">Seller Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Age */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
            <input
              type="text"
              name="age"
              value={form.age}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
            {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="text"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* NID Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">NID Number</label>
            <input
              type="text"
              name="nidNumber"
              value={form.nidNumber}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
            />
            {errors.nidNumber && <p className="text-red-500 text-xs mt-1">{errors.nidNumber}</p>}
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Upload NID Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}