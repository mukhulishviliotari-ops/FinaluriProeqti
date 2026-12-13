import styles from "./ProductCard.module.css";
import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ title, id, imageUrl, price, category }) => {
  return (
    <Link href={`/products/${id}`} className={styles.productCard}>
      <span className={styles.imageWrap}>
        <Image
          src={imageUrl}
          alt={title}
          width={600}
          height={520}
          sizes="(max-width: 460px) 100vw, (max-width: 720px) 50vw, (max-width: 1000px) 33vw, 25vw"
          className={styles.productImage}
        />
        <span className={styles.categoryTag}>{category}</span>
      </span>
      <span className={styles.infoCont}>
        <span className={styles.productTitle}>{title}</span>
        <span className={styles.price}>${Number(price).toFixed(2)}</span>
      </span>
      <span className={styles.cardAction} aria-hidden="true">View piece <span>↗</span></span>
    </Link>
  );
};

export default ProductCard;
