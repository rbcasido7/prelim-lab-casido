import React from "react";

export default function SearchBar() {
  return (
    <div className="flex items-center justify-between bg-white border rounded-full shadow-md px-4 py-2 mt-6 max-w-3xl mx-auto">
      <button className="px-4 py-2 font-medium hover:bg-gray-100 rounded-full">Anywhere</button>
      <span className="text-gray-300">|</span>
      <button className="px-4 py-2 font-medium hover:bg-gray-100 rounded-full">Any week</button>
      <span className="text-gray-300">|</span>
      <button className="px-4 py-2 font-medium text-gray-500 hover:bg-gray-100 rounded-full">
        Add guests
      </button>
      <button className="bg-red-500 text-white p-2 rounded-full ml-2">🔍</button>
    </div>
  );
}
