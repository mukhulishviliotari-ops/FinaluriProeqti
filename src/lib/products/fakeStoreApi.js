const PRODUCTS_API_URL = "https://fakestoreapi.com/products";

async function requestProducts(url) {
  let response;

  try {
    response = await fetch(url, { cache: "no-store" });
  } catch (error) {
    throw new Error("Unable to connect to the product service.", {
      cause: error,
    });
  }

  if (!response.ok) {
    const error = new Error(`Product service returned ${response.status}.`);
    error.status = response.status;
    throw error;
  }

  const responseBody = await response.text();
  if (!responseBody.trim()) return null;

  try {
    return JSON.parse(responseBody);
  } catch {
    throw new Error("Product service returned invalid JSON.");
  }
}

export async function getProducts(category) {
  const url = category
    ? `${PRODUCTS_API_URL}/category/${encodeURIComponent(category)}`
    : PRODUCTS_API_URL;
  const products = await requestProducts(url);

  if (!Array.isArray(products)) {
    throw new Error("Product service returned an invalid product list.");
  }

  return products;
}

export async function getProduct(id) {
  try {
    const product = await requestProducts(
      `${PRODUCTS_API_URL}/${encodeURIComponent(id)}`,
    );
    if (product === null) return null;

    if (!product || typeof product !== "object" || Array.isArray(product)) {
      throw new Error("Product service returned invalid product data.");
    }

    return product;
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}