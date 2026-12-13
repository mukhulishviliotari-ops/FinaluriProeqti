import Link from "next/link";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.headerCont}>
      <Link href="/" className={styles.logo} aria-label="Common Good home">
        <span className={styles.logoMark} aria-hidden="true">cg</span>
        <span>common good</span>
      </Link>
      <nav className={styles.navCont} aria-label="Main navigation">
        <Link href="/products" className={styles.navItem}>Shop</Link>
        <Link href="/about" className={styles.navItem}>Our story</Link>
        <Link href="/products" className={styles.shopLink}>
          Browse all <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}

export default Header;
