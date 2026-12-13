"use client";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

// useState, useEffect...

export default function Testpage() {
  // let count = 0;

  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("გამარჯობა");
    // Dependency array:
  }, []);

  useEffect(() => {
    // მაგ. ინფორმაციის წამოღება, შენახვა localStorage-ში.
    console.log(localStorage.getItem("userName"));
  }, []);

  const incrementByOne = () => {
    // count++;

    setCount((prevCount) => {
      // console.log(prevCount);

      return prevCount + 1;
    });
  };

  const decreamentByOne = () => {
    setCount((prevCount) => {
      if (prevCount === 0) return 0;
      return prevCount - 1;
    });
  };

  useEffect(() => {
    let countInStorage;
    try {
      countInStorage = JSON.parse(localStorage.getItem("count"));
    } catch {
      return;
    }
    if (!Number.isInteger(countInStorage) || countInStorage <= 0) return;

    const timeoutId = window.setTimeout(() => setCount(countInStorage), 0);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    localStorage.setItem("count", JSON.stringify(count));
  }, [count]);

  return (
    <main className={styles.mainCont}>
      <h2>{count}</h2>
      <div>
        <button onClick={incrementByOne}>+</button>
        {"     "}
        <button onClick={decreamentByOne}>-</button>
      </div>
    </main>
  );
}
