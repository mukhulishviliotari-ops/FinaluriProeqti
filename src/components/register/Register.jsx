import styles from "./Register.module.css";
import  Form  from "next/form";


function Register() {
  
//  let username = document.getElementById("username").value;
//  let email = document.getElementById("email").value;
//  let password = document.getElementById("password").value;
//  const submit = document.getElementsByClassName("submitButton")[0];


// function submit (){
 
// }

//  const hash2 = await bcrypt.hash(myPlaintextPassword, saltRounds);
//     // Store hash in your password DB.
// })();

    //  bcrypt.hash("userPassword", 10, funcrtion(err, hash) {
   
    //  }

  return (
    <main className={styles.main}>
      <section className={styles.card}>
        <h1 className={styles.title}>დარეგისტრირდი</h1>
        <Form className={styles.form}>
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
          </Form>
      </section>
    </main>
  );
}

export default Register;