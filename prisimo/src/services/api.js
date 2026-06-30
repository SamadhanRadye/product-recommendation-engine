const BASE_URL = "http://127.0.0.1:8000";

// Get random/home products
export async function getHomeProducts(limit = 12) {
  const res = await fetch(`${BASE_URL}/products/home?limit=${limit}`);
   const data = await res.json();
  console.log("Home products response:", data);
  return data;
}

// Get recommendations
export async function getRecommendations(productId, topN = 10) {
  const res = await fetch("http://127.0.0.1:8000/recommend", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_id: productId,
      top_n: topN,
    }),
  });

  return res.json();
}