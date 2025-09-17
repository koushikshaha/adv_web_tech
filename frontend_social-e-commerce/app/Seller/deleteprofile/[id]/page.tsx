"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function deleteaccount() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token");
      const sellerId = localStorage.getItem("sellerId");

      if (!token || !sellerId) {
        alert("No user found");
        return;
      }

      await axios.delete(
        `http://localhost:3333/Seller/deleteSellerById/${sellerId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // clear local data
      localStorage.removeItem("token");
      localStorage.removeItem("sellerId");

      setOpen(false);
      router.push("/"); // back to homepage
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete account");
    }
  };

  return (
   <>
  {/* Trigger button */}
  <button
    onClick={() => setOpen(true)}
    className="px-5 py-2.5 bg-red-600 text-white rounded-full font-medium text-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 hover:shadow-md"
  >
    Delete My Account
  </button>

  {/* Modal overlay */}
  {open && (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm">
      {/* Modal box */}
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md mx-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Confirm Account Deletion
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          This action is permanent and cannot be undone. Are you sure you want to delete your account?
        </p>

        <div className="flex justify-end gap-4">
          <button
            onClick={() => setOpen(false)}
            className="px-5 py-2.5 rounded-full bg-gray-200 text-gray-800 text-sm font-medium hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-all duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-5 py-2.5 rounded-full bg-red-600 text-white text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  )}
</>
  );
}
