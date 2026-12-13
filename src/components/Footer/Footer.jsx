import React from "react";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className={styles.footerCont}>
      <div className={styles.footerInner}>
        <span className={styles.footerBrand}>common good</span>
        <p>Useful things. Chosen with care.</p>
        <span className={styles.copyright}>© {year} Common Good</span>
      </div>
    </footer>
  );
};

export default Footer;
