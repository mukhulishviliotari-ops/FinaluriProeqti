import styles from "./Register.module.css";

function Register() {
  
  const username = "";
  const email = "";
  const password = "";

  const getUsername = (e) => {
    setUsername(e.target.value);
    if (e.target.value.length < 3) {
        e.target.setCustomValidity("მომხმარებლის სახელი უნდა იყოს მინიმუმ 3 სიმბოლო");
    };
    if (e.target.value.length > 20) {
        e.target.setCustomValidity("მომხმარებლის სახელი უნდა იყოს მაქსიმუმ 20 სიმბოლო");
    } else {
        e.target.setCustomValidity("");
    }
  };
  

  const getEmail = (e) => {
    setEmail(e.target.value);
  };

  const getPassword = (e) => {
    setPassword(e.target.value);
  };
console.log(username,email,password);
  return (
    <main className={styles.main}>
      <section className={styles.card}>
        <h1 className={styles.title}>დარეგისტრირდი</h1>
        <form className={styles.form}>
            <label htmlFor="username" className={styles.label}>
              მომხმარებლის სახელი
            </label>
            <input
              type="text"
              id="username"
              className={styles.input}
              placeholder="შეიყვანეთ მომხმარებლის სახელი"
            />
            <label htmlFor="email" className={styles.label}>
                ელ.ფოსტა
            </label>
            <input
              type="email"
              id="email"
              className={styles.input}
              placeholder="შეიყვანეთ ელ.ფოსტა"
            />
            <label htmlFor="password" className={styles.label}>
                პაროლი
            </label>
            <input
              type="password"
              id="password"
              className={styles.input}
              placeholder="შეიყვანეთ პაროლი"
            />
            <button type="submit" className={styles.submitButton}>
                დარეგისტრირდი
            </button>
          </form>
      </section>
    </main>
  );
}

export default Register;