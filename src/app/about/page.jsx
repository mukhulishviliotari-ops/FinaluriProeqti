import styles from "./page.module.css";
import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer/Footer";

const About = () => {
    return (
        <>
        <main className={styles.main}>
            <section className={styles.intro}>
                
                <h1>მე ვარ ოთო მუხულიშვილი</h1>
                <Image
                    className={styles.profileImage}
                    src="/profile.jpg"
                    alt="ოთო მუხულიშვილის პროფილის ფოტო"
                    width={200}
                    height={200}
                    loading="eager"
                />
                <p className={styles.lead}>
                    ეს არის ფინალუქი პროექტი რომლეიც შეიქმნა 2026 წლის დეკემბერში. მოცემული აპლიკაციის მიზანია 
                    მოაწოდოს პოსტები აღებული api ლინკიდან და ჩატვირტოს მთავარ გგვერძე,ასევე უზრუნველყოს და დაიმახსოვროს მომხმარებლის მოწონებული,დაკომენტარებული
                    პოსტები და ა.შ. იმედია აპლიკაცია მოგეწონებათ, მადლობა ყურადღებისათვის.                </p>
                <Link className={styles.communityLink} href="https://github.com/mukhulishviliotari-ops/FinaluriProeqti">
                    GitHub <span aria-hidden="true">↗</span>
                </Link>
            </section>
            <section className={styles.values} aria-label="ჩვენი სივრცის პრინციპები">
                <article className={styles.value}>
                    <span className={styles.valueNumber}>01</span>
                     <h2 className={styles.shefaseba}>შეაფასე აპლიკაცია გითჰაბზე</h2>
                     
                </article>
                
            </section>
        </main>
        <Footer />
        </>
    );
};

export default About;