import { useState } from "react";

function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    alert(
      `Searching for ${keyword} jobs in ${location}`
    );
  };

  return (
    <section className="-mt-10 relative z-10">
      <div className="max-w-5xl mx-auto px-6">

        <div className="bg-white shadow-xl rounded-2xl p-6 flex flex-col md:flex-row gap-4">

          <input
            type="text"
            placeholder="Skills, Role, Company"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="flex-1 border p-4 rounded-lg"
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 border p-4 rounded-lg"
          />

          <button
            onClick={handleSearch}
            className="bg-blue-600 text-white px-8 rounded-lg hover:bg-blue-700"
          >
            Search
          </button>

        </div>

      </div>
    </section>
  );
}

export default SearchBar;