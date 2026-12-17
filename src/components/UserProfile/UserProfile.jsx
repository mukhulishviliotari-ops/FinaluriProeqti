"use client";

import { startTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./UserProfile.module.css";

const USERS_KEY = "lizard-users";
const SESSION_KEY = "lizard-session";

export default function UserProfile({ username }) {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    try {
      const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
      const activeUsername = localStorage.getItem(SESSION_KEY);
      const account = Array.isArray(users)
        ? users.find((item) => item.username.toLowerCase() === username.toLowerCase())
        : null;

      if (!account || activeUsername?.toLowerCase() !== username.toLowerCase()) {
        router.replace("/register");
        return;
      }
      startTransition(() => setUser(account));
    } catch {
      router.replace("/register");
    } finally {
      startTransition(() => setIsChecking(false));
    }
  }, [router, username]);

  function signOut() {
    localStorage.removeItem(SESSION_KEY);
    router.replace("/register");
  }

  if (isChecking) return <main className={styles.main} aria-live="polite">იტვირთება...</main>;
  if (!user) return <main className={styles.main}>ანგარიში ვერ მოიძებნა.</main>;

  return (
    <main className={styles.main}>
      <section className={styles.profile} aria-labelledby="profile-title">
        <p className={styles.eyebrow}>პირადი გვერდი</p>
        <h1 id="profile-title">გამარჯობა, {user.username}!</h1>
        <p>{user.email}</p>
        <button type="button" onClick={signOut}>გასვლა</button>
      </section>
    </main>
  );
}