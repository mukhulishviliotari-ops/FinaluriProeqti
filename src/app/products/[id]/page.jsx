import styles from "./page.module.css";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/products/fakeStoreApi";
import Image from "next/image";

export const instant = false;

const ProductPage = async ({ params }) => {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const product = await getProduct(id);
  if (!product) notFound();

  const { title, description, price, image } = product;
  const rating = product.rating?.rate;

  return (
    <main className={styles.mainCont}>
      <Link href="/products" className={styles.backLink}>
        <span aria-hidden="true">←</span> Back to the collection
      </Link>
      <div className={styles.productCont}>
        <div className={styles.imgCont}>
          <Image
            src={image || "/image-placeholder.png"}
            alt={title}
            width={400}
            height={300}
            className={styles.productImage}
            loading="eager"
          />
        </div>
        <div className={styles.productInfoCont}>
          <p className={styles.eyebrow}>{product.category}</p>
          <h1>{title}</h1>
          {rating && (
            <p className={styles.rating}>
              <span aria-hidden="true">★</span> {rating} / 5
              <span className={styles.reviewCount}>
                ({product.rating.count} reviews)
              </span>
            </p>
          )}
          <p className={styles.description}>{description}</p>
          <div className={styles.purchaseRow}>
            <span className={styles.price}>${Number(price).toFixed(2)}</span>
            <span className={styles.availability}>In the collection</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
