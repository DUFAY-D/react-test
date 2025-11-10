function ProductItem({ product }) {
  return (
    <li style={{ marginBottom: 10 }}>
      {product.name} – {product.price}€
    </li>
  );
}

export default ProductItem;
