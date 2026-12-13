import type { Metadata } from "next";
import ErrorDigits from "@/components/ErrorDigits";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "404 – Page Not Found | Agrigate" };

export default function NotFound() {
  return (
    <main className={styles.page}>
      <h1 className="sr-only">404: Page Not Found</h1>
      <p className="sr-only">
        Oops! The page you are looking for has flown away.
        While you’re here feed the fishes if you may.
      </p>
      <ErrorDigits />
    </main>
  );
}
