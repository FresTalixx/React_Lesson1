import type { ProductItem } from "../types";

export const ProductCard = (props: { prods: ProductItem[] }) => {
  return (
    <>
      {props.prods.length === 0 && (
        <h3>For now there are no products available.</h3>
      )}
      {props.prods.length > 0 &&
        props.prods.map((product) => (
          <div key={product.id} className="productCard">
            <h2 className="title">{product.title}</h2>
            <h3 className="price">{product.price}</h3>

            {product.isSale && <h4 className="isSale">SALE</h4>}
            {product.isNew && <h4 className="IsNew">NEW</h4>}
            {product.stockCount > 0 ? (
              <h4 className="stockCount available">
                Available: {product.stockCount} units
              </h4>
            ) : (
              <h4 className="stockCount outOfStock">Out of Stock</h4>
            )}
          </div>
        ))}
    </>
  );
};
