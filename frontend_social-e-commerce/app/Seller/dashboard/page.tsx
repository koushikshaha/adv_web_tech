"use client";
import SellerFooter from "@/components/seller/sellerfooter";
import SellerHeader from "@/components/seller/sellerheader";
import SellerNavbar from "@/components/seller/sellernavbar";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const salesData = [
  { name: "Jan", sales: 400 },
  { name: "Feb", sales: 300 },
  { name: "Mar", sales: 500 },
  { name: "Apr", sales: 200 },
  { name: "May", sales: 600 },
];

export default function SellerDashboard() {
  return (
    <>

    <div>
      <h2 className="text-2xl font-bold mb-6">Seller Dashboard</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Total Sales</h3>
          <p className="text-2xl font-semibold">$12,340</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Orders</h3>
          <p className="text-2xl font-semibold">320</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Products</h3>
          <p className="text-2xl font-semibold">58</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-sm text-gray-500">Revenue</h3>
          <p className="text-2xl font-semibold">$25,670</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-6 rounded-xl shadow-md h-96">
        <h3 className="text-lg font-semibold mb-4">Monthly Sales</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="sales" fill="#7E22CE" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      </div>
    
      </>
  );
}