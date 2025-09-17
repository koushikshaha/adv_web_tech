"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";

interface OrderItem {
  id: number;
  productTitle: string;
  productCategory: string;
  unitPrice: number | string;
  quantity: number;
  totalPrice: number | string;
}

interface Order {
  orderNumber: string;
  createdAt: string;
  status: string;
  totalAmount: number | string;
  buyerName?: string;
  buyerId: number;
  shippingAddress: string;
  notes?: string;
  orderItems: OrderItem[];
}

const SellerOrderDetails = () => {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const params = useParams();
  const id = params?.id as string;

  useEffect(() => {
    if (id) fetchOrderDetails();
  }, [id]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("seller_token");
      const response = await axios.get(
        `http://localhost:3333/orders/seller/my-orders/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setOrder(response.data);
      setError("");
    } catch (err) {
      setError("Failed to fetch order details. Please try again.");
      console.error("Error fetching order details:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "shipped":
        return "bg-indigo-100 text-indigo-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="h-32 bg-gray-200 rounded mb-6"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
          <Link href="/seller/orders" className="text-indigo-600 hover:text-indigo-900">
            ← Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link href="/seller/orders" className="text-indigo-600 hover:text-indigo-900 mb-4 inline-block">
            ← Back to Orders
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
          <p className="text-gray-600 mt-2">Order #{order.orderNumber}</p>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Order Information</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Order Date:</span> {formatDate(order.createdAt)}</p>
                <p>
                  <span className="font-medium">Status:</span>
                  <span
                    className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(order.status)}`}
                  >
                    {order.status}
                  </span>
                </p>
                <p><span className="font-medium">Total Amount:</span> ${parseFloat(order.totalAmount as string).toFixed(2)}</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Shipping Information</h3>
              <div className="space-y-2">
                <p><span className="font-medium">Buyer:</span> {order.buyerName || `Buyer #${order.buyerId}`}</p>
                <p><span className="font-medium">Address:</span> {order.shippingAddress}</p>
                {order.notes && <p><span className="font-medium">Notes:</span> {order.notes}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Order Items</h3>
          <div className="space-y-4">
            {order.orderItems?.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-4 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center">
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900">{item.productTitle}</h4>
                    <p className="text-sm text-gray-500">{item.productCategory}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    ${parseFloat(item.unitPrice as string).toFixed(2)} × {item.quantity}
                  </p>
                  <p className="text-sm font-medium text-gray-900">
                    ${parseFloat(item.totalPrice as string).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerOrderDetails;
