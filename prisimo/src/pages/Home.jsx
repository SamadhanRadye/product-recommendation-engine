import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductGrid from "../components/ProductGrid";
import { getHomeProducts } from "../services/api";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getHomeProducts(12)
      .then((data) => {
        // Direct assignment ensures the format matches whatever SearchBar sets
        setProducts(data);
        console.log("Home products loaded:", data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Home products error:", err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="home">
      <section className="hero">
        <h1>Discover Products</h1>
        <p>Search products and find similar recommendations.</p>

        {/* FIX #1: Pass the state setter down to the search bar! */}
        <SearchBar setProducts={setProducts} />
      </section>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <ProductGrid products={products} />
      )}
    </main>
  );
}

export default Home;