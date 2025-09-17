"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";

interface Seller {
  id: number;
  name: string;
  nidImage?: string; // Already absolute URL from backend
}

export default function SellerHeader() {
  const router = useRouter();
  const [seller, setSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSeller = async () => {
      try {
        const token = localStorage.getItem("token");
        const sellerId = localStorage.getItem("sellerId");

        if (!token || !sellerId) {
          router.push("/login");
          return;
        }

        const res = await axios.get(
          `http://localhost:3333/Seller/getSellerById/${sellerId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        // Backend already gives absolute URL, so no path adjustments needed
        setSeller(res.data.data ?? res.data);
      } catch (err) {
        console.error("Failed to fetch seller info", err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchSeller();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("sellerId");
    router.push("/login");
  };

  if (loading) {
    return (
      <header className="bg-purple-700 text-white p-4 shadow-md text-center">
        Loading seller info...
      </header>
    );
  }

  if (!seller) return null;

  return (
  <header className="bg-gradient-to-r from-purple-700 to-indigo-700 text-white shadow-lg py-4 px-6 flex items-center justify-between sticky top-0 z-10">
    {/* Left side: profile image + name + edit */}
    <div className="flex items-center gap-4">
      <Image
        src={seller.nidImage || "/default.jpg"} // Backend gives absolute URL
        alt="Seller Profile"
        width={48}
        height={48}
        className="rounded-full aspect-square border-2 border-white object-cover ring-2 ring-purple-300/50"
      />
      <span className="font-semibold text-xl tracking-tight">{seller.name}</span>
      <button
        onClick={() => router.push(`/Seller/edit-profile/${seller.id}`)}
        className="px-4 py-1.5 rounded-full text-sm font-medium bg-white text-purple-700 shadow-md hover:bg-purple-50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200"
      >
        Edit Profile
      </button>
    </div>

    {/* Right side: logout */}
    <button
      onClick={handleLogout}
      className="px-5 py-2.5 rounded-full text-sm font-medium bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all duration-200 hover:shadow-md"
    >
      Sign Out
    </button>
  </header>
);
}
