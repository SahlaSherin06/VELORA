import type { Product } from "@/types/product";

async function parseErrorMessage(
  response: Response,
  fallback: string
): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string };
    if (data?.error) {
      return data.error;
    }
  } catch {
    // Ignore non-JSON error bodies and use fallback message
  }
  return fallback;
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch("/api/products");

  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      "Unable to load the collection right now. Please try again."
    );
    throw new Error(message);
  }

  const data = (await response.json()) as { products?: Product[] };
  if (!Array.isArray(data.products)) {
    throw new Error("Unexpected response format from products API.");
  }

  return data.products;
}

export async function getProductById(id: number | string): Promise<Product> {
  const response = await fetch(
    `/api/products/${encodeURIComponent(String(id))}`
  );

  if (!response.ok) {
    const message = await parseErrorMessage(
      response,
      "Unable to load product details."
    );
    throw new Error(message);
  }

  const data = (await response.json()) as { product?: Product };
  if (!data.product) {
    throw new Error("Product data is missing in API response.");
  }

  return data.product;
}
