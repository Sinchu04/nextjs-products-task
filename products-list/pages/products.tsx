import styles from "../styles/Home.module.css";

type Props = {
  products: {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
      rate: number;
      count: number;
    };
  }[];
};

export default function Products({ products }: Props) {
  return (
    <div>
      <h1>Products List</h1>

      <div className={styles.products}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <img
              src={product.image}
              alt={product.title}
              width="150"
            />

            <h2>{product.title}</h2>

            <p>Category: {product.category}</p>

            <p>Price: ${product.price}</p>

            <p>{product.description.substring(0, 100)}...</p>

            <p>
              ⭐ Rating: {product.rating.rate} ({product.rating.count} reviews)
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const res = await fetch("https://fakestoreapi.com/products", {
      headers: {
        Accept: "application/json",
      },
    });

    console.log("Status:", res.status);
    console.log("Content-Type:", res.headers.get("content-type"));

    const text = await res.text();
    console.log("Response:", text.substring(0, 200));

    const products = JSON.parse(text);

    return {
      props: {
        products,
      },
    };
  } catch (error) {
    console.error("Error fetching products:", error);

    return {
      props: {
        products: [],
      },
    };
  }
}