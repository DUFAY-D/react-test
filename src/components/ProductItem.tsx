import React from "react";

const ProductItem = ({ product }: any) => {
  return (
    <li style={{ marginBottom: 10 }}>
      {product.name} – {product.price}€
    </li>
  );
}

export default React.memo(ProductItem);
