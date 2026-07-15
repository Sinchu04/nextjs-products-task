import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.home}>
      <h1>Welcome to My Store 🛒</h1>

      <p>
        Discover amazing products at the best prices.
      </p>

      <Link href="/products" className={styles.button}>
        View Products
      </Link>
    </div>
  );
}