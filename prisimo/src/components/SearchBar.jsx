import { useState } from "react";
import "../styles/SearchBar.css";

// Consider moving this to an .env file later
const API_BASE_URL = "http://127.0.0.1:8000";

function SearchBar({ setProducts }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE_URL}/products/search?q=${encodeURIComponent(query.trim())}`
      );
      
      if (!res.ok) {
        throw new Error(`Server responded with status: ${res.status}`);
      }

      const data = await res.json();
      setProducts(data); 
    } catch (error) {
      console.error("Error fetching search results:", error);
      // Optional: Add a state hook to display an error message to the user here
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
      />
      <button type="submit" disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  );
}

export default SearchBar;