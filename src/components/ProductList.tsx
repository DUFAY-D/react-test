import { useProducts } from "../utils";
import ProductItem from "./ProductItem";

function ProductList() {
  const {products, isLoading, error} = useProducts()
  
  if (isLoading) return <div>...Loading</div>
  if (error) return <div>{error}</div>
  
  return (
    <div>
      <ul>
        {products.map((p) => (
          <ProductItem product={p} />
        ))}
      </ul>
    </div>
    
  );
}

export default ProductList;
