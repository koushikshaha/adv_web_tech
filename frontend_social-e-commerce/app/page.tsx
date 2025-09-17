import Image from "next/image";

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <h1 className="text-3xl font-bold">Welcome to Seller Portal</h1>
      <div className="space-x-4">
        <Link href="/login" className="px-4 py-2 bg-blue-500 text-white rounded">
          Login
        </Link>
        <Link href="/Registration" className="px-4 py-2 bg-green-500 text-white rounded">
          Register
        </Link>
      </div>
    </div>
  );
}