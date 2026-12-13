import styles from "./page.module.css";
import Link from "next/link";
import ProductCard from "@/components/ProductCard/ProductCard";
import { getProducts } from "@/lib/products/fakeStoreApi";

export const instant = false;
const categories = [
  { label: "All pieces", value: "" },
  { label: "Jewelry", value: "jewelery" },
  { label: "Electronics", value: "electronics" },
  { label: "Men's clothing", value: "men's clothing" },
  { label: "Women's clothing", value: "women's clothing" },
];

const ProductPage = async ({ searchParams }) => {
  const { category } = await searchParams;
  const activeCategory = typeof category === "string" ? category : "";
  const products = await getProducts(activeCategory || undefined);

  return (
    <main className={styles.mainCont}>
      <header className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>CODEIT / THE COLLECTION</p>
          <h1>Good things, picked well.</h1>
          <p className={styles.introCopy}>
            Useful finds and everyday favorites, gathered in one place.
          </p>
        </div>
        <p className={styles.itemCount}>
          <strong>{products.length.toString().padStart(2, "0")}</strong>
          <span>{products.length === 1 ? "piece" : "pieces"}</span>
        </p>
      </header>

      <nav className={styles.categoryNav} aria-label="Filter products by category">
        {categories.map((item) => {
          const href = item.value
            ? `/products?category=${encodeURIComponent(item.value)}`
            : "/products";

          return (
            <Link
              key={item.label}
              href={href}
              className={`${styles.categoryLink} ${
                activeCategory === item.value ? styles.activeCategory : ""
              }`}
              aria-current={activeCategory === item.value ? "page" : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className={styles.productListCont}>
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              id={product.id}
              imageUrl={product.image}
              price={product.price}
              category={product.category}
            />
          ))
        ) : (
          <p className={styles.emptyState}>No pieces in this category yet.</p>
        )}
      </div>
    </main>
  );
};

export default ProductPage;
