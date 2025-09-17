"use client";
import Link from "next/link";

const products = [
  { 
    id: "1", 
    name: "Wireless Headphones", 
    description: "High-quality wireless headphones", 
    image: "/images/headphone.jpeg" 
  },
  { 
    id: "2", 
    name: "Smart Watch", 
    description: "Smart watch with multiple features", 
    image: "/images/watch.jpeg" 
  },
  { 
    id: "3", 
    name: "iphone", 
    description: "Iphone 15 pro max", 
    image: "/images/iphone.jpeg" 
  },
  { 
    id: "4", 
    name: "book", 
    description: "novel book", 
    image: "/images/novel.jpeg" 
  },
];

export default function Productcart() {
  return (
    <div>
      <h1>All Products</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "20px", listStyle: "none" }}>
            <h2>{p.name}</h2>
            <p>{p.description}</p>
            {/* Product Image */}
            <img 
              src={p.image} 
              alt={p.name} 
              width={200} 
              height={200} 
              style={{ borderRadius: "10px", margin: "10px 0" }} 
            />
            <br />
            <Link href={`/Seller/product/${p.id}`}>
              <button style={{ background: "green", color: "white", padding: "5px 10px", borderRadius: "5px" }}>
                View Details
              </button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
