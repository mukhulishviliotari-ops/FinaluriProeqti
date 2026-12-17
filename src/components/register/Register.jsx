"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Register.module.css";

const USERS_KEY = "lizard-users";
const SESSION_KEY = "lizard-session";

function readUsers() {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function Register() {
  const router = useRouter();
  const [mode, setMode] = useState("register");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    try {
      const users = readUsers();
      const normalizedUsername = username.trim();

      if (mode === "register") {
        const duplicate = users.some(
          (user) => user.username.toLowerCase() === normalizedUsername.toLowerCase(),
        );
        if (duplicate) throw new Error("ეს მომხმარებლის სახელი უკვე დაკავებულია.");

        const response = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "register", password }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "რეგისტრაცია ვერ შესრულდა.");

        users.push({ username: normalizedUsername, email: email.trim(), passwordHash: result.passwordHash });
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
      } else {
        const user = users.find(
          (savedUser) => savedUser.username.toLowerCase() === normalizedUsername.toLowerCase(),
        );
        if (!user) throw new Error("ასეთი მომხმარებელი ვერ მოიძებნა.");

        const response = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "login", password, passwordHash: user.passwordHash }),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "პაროლი არასწორია.");
      }

      localStorage.setItem(SESSION_KEY, normalizedUsername);
      setPassword("");
      router.push(`/users/${encodeURIComponent(normalizedUsername)}`);
    } catch (error) {
      setMessage(error.message || "მოთხოვნა ვერ შესრულდა. სცადეთ თავიდან.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const isRegistering = mode === "register";

  return (
    <main className={styles.main}>
      <section className={styles.card} aria-labelledby="register-title">
        <p className={styles.eyebrow}>ლიზარდობა / ანგარიში</p>
        <h1 className={styles.title} id="register-title">
          {isRegistering ? "შექმენი ანგარიში" : "კეთილი დაბრუნება"}
        </h1>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="username" className={styles.label}>მომხმარებლის სახელი</label>
          <input
            type="text"
            id="username"
            className={styles.input}
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            autoComplete="username"
            minLength={3}
            maxLength={24}
            required
          />
          {isRegistering && (
            <>
              <label htmlFor="email" className={styles.label}>ელ.ფოსტა</label>
              <input
                type="email"
                id="email"
                className={styles.input}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </>
          )}
          <label htmlFor="password" className={styles.label}>პაროლი</label>
          <input
            type="password"
            id="password"
            className={styles.input}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={isRegistering ? "new-password" : "current-password"}
            minLength={8}
            required
          />
          {message && <p className={styles.message} role="alert">{message}</p>}
          <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
            {isSubmitting ? "მუშავდება..." : isRegistering ? "დარეგისტრირდი" : "შესვლა"}
          </button>
        </form>
        <button
          type="button"
          className={styles.modeButton}
          onClick={() => {
            setMode(isRegistering ? "login" : "register");
            setMessage("");
          }}
        >
          {isRegistering ? "უკვე გაქვს ანგარიში? შედი" : "შექმენი ანგარიში"}
        </button>
        <p className={styles.notice}>ანგარიშები ინახება მხოლოდ ამ ბრაუზერში.</p>
      </section>
    </main>
  );
}

export default Register;