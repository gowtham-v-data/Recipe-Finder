import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar: React.FC<{ onSearch: (query: string) => void }> = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-center w-full max-w-lg mx-auto mt-10"
    >
      <div className="relative w-full">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Feeling hungry? Start typing! 🍔"
          className="w-full py-3 pl-5 pr-14 rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800 text-base transition placeholder-gray-400"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-700 p-3 "
          aria-label="Search"
        >
          <FaSearch />
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
