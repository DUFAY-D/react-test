import { useEffect, useState } from "react";
import ProductItem from "./ProductItem";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data['data']));
  }, []);

  return (
    <ul>
      {products.map((p, index) => (
        <ProductItem key={index} product={p} />
      ))}
    </ul>
  );
}

export default ProductList;
