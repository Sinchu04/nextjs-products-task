import styles from "../styles/Home.module.css";

type Props = {
  products: {
    id: number;
    title: string;
    price: number;
    description: string;
    category: {
      id: number;
      name: string;
      image: string;
    };
    images: string[];
  }[];
  error: string | null;
};

export default function Products({ products, error }: Props) {
  return (
    <div>
      <h1>Products List</h1>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.products}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <img
              src={product.images?.[0] ?? "/placeholder.png"}
              alt={product.title}
              width="150"
            />

            <h2>{product.title}</h2>

            <p>Category: {product.category?.name ?? "Uncategorized"}</p>

            <p>Price: ${product.price}</p>

            <p>{product.description.substring(0, 100)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch("https://api.escuelajs.co/api/v1/products", {
      headers: { Accept: "application/json" },
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      throw new Error("API returned non-JSON response");
    }

    const products = await res.json();

    return {
      props: {
        products,
        error: null,
      },
    };
  } catch (error) {
    console.error("Error fetching products:", error);

    return {
      props: {
        products: [],
        error: "Unable to load products right now. Please try again shortly.",
      },
    };
  }
}