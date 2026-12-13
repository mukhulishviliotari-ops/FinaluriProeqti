import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.headerCont}>
      <Link href="/" className={styles.logo} aria-label="Common Good home">
        <Image 
          src="/store.png" 
          alt="" 
          width={42} 
          height={42} 
          className={styles.logoMark} 
        />
        <span>პროსტა მაღაზია</span>
      </Link>
      <nav className={styles.navCont} aria-label="Main navigation">
        <Link href="/products" className={styles.navItem}>მაღაზია</Link>
        <Link href="/about" className={styles.navItem}>მიმოხილვები</Link>
        <Link href="/products" className={styles.shopLink}>
          ნახე ყველა <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}

export default Header;