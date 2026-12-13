import styles from "./page.module.css";
import Link from "next/link";

const About = () => {
    return (
        <main className={styles.main}>
            <section className={styles.intro}>
                <p className={styles.eyebrow}>პროსტა მაღაზია / პატარა ამბები</p>
                <h1>ყოველდღიურობა უკეთესია, როცა ერთმანეთს ვუზიარებთ.</h1>
                <p className={styles.lead}>
                    ეს არის პატარა სივრცე ფოტოებისთვის, ფიქრებისთვის და ამბებისთვის,
                    რომლებიც ჩვეულებრივ დღეს განსაკუთრებულს ხდის. დაათვალიერე,
                    დატოვე კეთილი კომენტარი და გაუზიარე შენი ამბავიც სხვებს.
                </p>
                <Link className={styles.communityLink} href="/#feed">
                    ამბების ნახვა <span aria-hidden="true">↗</span>
                </Link>
            </section>
            <section className={styles.values} aria-label="ჩვენი სივრცის პრინციპები">
                <article className={styles.value}>
                    <span className={styles.valueNumber}>01</span>
                    <h2>იყავი გულწრფელი</h2>
                    <p>პატარა, ნამდვილი ამბები ყოველთვის საინტერესოა.</p>
                </article>
                <article className={styles.value}>
                    <span className={styles.valueNumber}>02</span>
                    <h2>გაუზიარე სხვებს</h2>
                    <p>სასიამოვნო მომენტი კიდევ უფრო კარგია, როცა მას ვაზიარებთ.</p>
                </article>
                <article className={styles.value}>
                    <span className={styles.valueNumber}>03</span>
                    <h2>იყავი კეთილი</h2>
                    <p>ერთი თბილი კომენტარიც კი ვიღაცის დღეს ცვლის.</p>
                </article>
            </section>
        </main>
    );
};

export default About;