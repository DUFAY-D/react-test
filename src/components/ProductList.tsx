import { useEffect, useState } from "react";
import ProductItem from "./ProductItem";

function ProductList() {
  const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch("https://fakerapi.it/api/v2/products?_quantity=10000")
//       .then((res) => res.json())
//       .then((data) => setProducts(data['data']));
//   }, []);

  return (
    <ul>
      {products.map((p) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </ul>
  );
}

export default ProductList;
