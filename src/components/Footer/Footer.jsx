"use client";

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import styles from "./Footer.module.css";

function Footer() {
    const [currentYear, setCurrentYear] = useState("");

    useEffect(() => {
        startTransition(() => setCurrentYear(new Date().getFullYear()));
    }, []);

    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.brandBlock}>
                    <Link className={styles.brand} href="/">ლიზარდობა</Link>
                    <p>შექმნილია ოთო მუხულიშვილის მიერ</p>
                </div>
                <nav className={styles.navigation} aria-label="Footer ნავიგაცია">
                    <Link href="/">პოსტები</Link>
                    <Link href="/about">ჩვენ შესახებ</Link>
                    <Link href="/register">ანგარიში</Link>
                </nav>
                <div className={styles.meta}>
                    <Link
                        className={styles.communityLink}
                        href="https://github.com/mukhulishviliotari-ops/FinaluriProeqti"
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub <span aria-hidden="true">↗</span>
                    </Link>
                    <p>© {currentYear} ლიზარდობა. ყველა უფლება დაუცველია იმიტორო სატესტო ვერსიაა.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;