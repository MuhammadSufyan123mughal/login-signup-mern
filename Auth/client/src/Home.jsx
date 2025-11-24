import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 p-6">
      <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-lg w-full text-center">
        <h1 className="text-4xl font-extrabold text-purple-700">
          Welcome ✨
        </h1>

        <p className="text-gray-600 mt-4 text-lg">
          You have successfully logged in.
          Let's get started!
        </p>

        <button
          className="mt-8 bg-purple-600 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-purple-700 transition"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}