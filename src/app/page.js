import styles from "./page.module.css";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard/ProductCard";
import { getProducts } from "@/lib/products/fakeStoreApi";

export default async function Home() {
  const products = await getProducts().catch(() => []);
  const featuredProducts = products.slice(0, 4);
  const heroProduct = products[0];

  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>GOOD THINGS, FOUND</p>
          <h1>Everyday things, a little more considered.</h1>
          <p className={styles.heroDescription}>
            A thoughtful mix of useful pieces, small pleasures, and things worth
            keeping around.
          </p>
          <Link className={styles.primaryLink} href="/products">
            Explore the collection <span aria-hidden="true">↗</span>
          </Link>
          <p className={styles.heroNote}>A good find can change your day.</p>
        </div>
        <Link
          className={styles.heroVisual}
          href={heroProduct ? `/products/${heroProduct.id}` : "/products"}
          aria-label={heroProduct ? `Discover ${heroProduct.title}` : "Explore the collection"}
        >
          <span className={styles.visualLabel}>A DAILY FAVORITE</span>
          <span className={styles.visualIndex}>01 / 04</span>
          {heroProduct ? (
            <Image
              src={heroProduct.image}
              alt={heroProduct.title}
              fill
              priority
              sizes="(max-width: 760px) 100vw, 48vw"
              className={styles.heroImage}
            />
          ) : (
            <span className={styles.imageFallback}>A GOOD FIND</span>
          )}
          <span className={styles.visualCaption}>
            {heroProduct?.title || "Something good is waiting"}
            <span aria-hidden="true">↗</span>
          </span>
        </Link>
      </section>

      <section className={styles.promiseBar} aria-label="Our approach">
        <p><span>01</span> Useful by design</p>
        <p><span>02</span> Chosen with care</p>
        <p><span>03</span> Made for the everyday</p>
      </section>

      <section className={styles.featuredSection}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>THE CURRENT EDIT</p>
            <h2>Good picks, right now.</h2>
          </div>
          <Link className={styles.textLink} href="/products">
            Shop everything <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {featuredProducts.length > 0 ? (
          <div className={styles.productGrid}>
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                id={product.id}
                imageUrl={product.image}
                price={product.price}
                category={product.category}
              />
            ))}
          </div>
        ) : (
          <p className={styles.emptyState}>
            Our collection is taking a moment to load. Please visit again soon.
          </p>
        )}
      </section>

      <section className={styles.storyBand}>
        <p className={styles.eyebrow}>A SMALLER, BETTER WAY TO BROWSE</p>
        <div className={styles.storyContent}>
          <h2>Less noise. More things you’ll actually use.</h2>
          <Link className={styles.storyLink} href="/about">
            Get to know us <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
