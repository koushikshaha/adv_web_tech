"use client";
import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

export default function ProductTable() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "iPhone 15", price: 999, stock: 20 },
    { id: 2, name: "Samsung Galaxy S24", price: 899, stock: 15 },
    { id: 3, name: "OnePlus 12", price: 799, stock: 10 },
    { id: 4, name: "Google Pixel 9", price: 849, stock: 12 },
  ]);

  const handleAddProduct = () => {
    const newProduct: Product = {
      id: products.length + 1,
      name: `New Product ${products.length + 1}`,
      price: Math.floor(Math.random() * 1000),
      stock: Math.floor(Math.random() * 50),
    };
    setProducts([...products, newProduct]);
  };

  return (
    <div className="p-6">
      <button
        onClick={handleAddProduct}
        className="mb-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Add Product
      </button>

      <table className="w-full border border-gray-300">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">ID</th>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Price ($)</th>
            <th className="border px-4 py-2">Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className="text-center">
              <td className="border px-4 py-2">{product.id}</td>
              <td className="border px-4 py-2">{product.name}</td>
              <td className="border px-4 py-2">{product.price}</td>
              <td className="border px-4 py-2">{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
