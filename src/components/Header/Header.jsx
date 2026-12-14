import Link from "next/link";
import Image from "next/image";
import Bright from "@/components/BrightTheme/Bright";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.headerCont}>
      <Link href="/" className={styles.logo} aria-label="ისქროლავე - მთავარი გვერდი">
        <Image 
          src="/reptile.png" 
          alt="" 
          width={42} 
          height={42} 
          className={styles.logoMark} 
        />
        <span>ლიზარდობა</span>
      </Link>
      <nav className={styles.navCont} aria-label="მთავარი ნავიგაცია">
        <Link href="/" className={styles.navItem}>პოსტები</Link>
        <Link href="/about" className={styles.navItem}>ჩვენ შესახებ</Link>
        <Link href="/register" className={styles.navItem}>დარეგისტრირდი</Link>
        <Bright />
      </nav>
    </header>
  );
}

export default Header;