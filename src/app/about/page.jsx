import styles from "./page.module.css";
import Link from "next/link";

const About = () => {
    return (
        <main className={styles.main}>
            <section className={styles.intro}>
                <p className={styles.eyebrow}>A NOTE FROM COMMON GOOD</p>
                <h1>Thoughtful things for the everyday.</h1>
                <p className={styles.lead}>
                    We believe the things around us should earn their place. So we gather
                    useful pieces, little pleasures, and dependable favorites that make
                    ordinary days feel a bit more considered.
                </p>
                <Link className={styles.shopLink} href="/products">
                    Meet the collection <span aria-hidden="true">↗</span>
                </Link>
            </section>
            <section className={styles.values} aria-label="What guides our collection">
                <article className={styles.value}>
                    <span className={styles.valueNumber}>01</span>
                    <h2>Choose with care</h2>
                    <p>Every find should bring something useful, lovely, or lasting.</p>
                </article>
                <article className={styles.value}>
                    <span className={styles.valueNumber}>02</span>
                    <h2>Keep it human</h2>
                    <p>Good design is thoughtful, approachable, and made for real life.</p>
                </article>
                <article className={styles.value}>
                    <span className={styles.valueNumber}>03</span>
                    <h2>Make room for good</h2>
                    <p>A smaller, clearer collection makes finding a favorite easier.</p>
                </article>
            </section>
        </main>
    );
};

export default About;