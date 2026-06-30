import products from "../assets/products.json";

// simple rule-based recommender (frontend version)
export function getRecommendations(productId, limit = 4) {
  const current = products.find((p) => p.id === productId);

  if (!current) return [];

  return products
    .filter((p) => p.id !== productId)
    .filter((p) => p.category === current.category) // same category = similar
    .slice(0, limit);
}