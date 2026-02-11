"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-100 to-purple-200">

      <h1 className="text-5xl font-bold mb-6 text-gray-800">
        📞 Contact Management System
      </h1>

      <Link href="/contacts">
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl text-lg shadow-lg">
          Go To Contacts
        </button>
      </Link>

    </div>
  );
}
