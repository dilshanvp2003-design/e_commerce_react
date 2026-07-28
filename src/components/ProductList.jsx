import products from "../data/products";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

function ProductList() {
  const dispatch = useDispatch();

  return (
    <>
      {products.map((item) => (
        <div className="product-card" key={item.id}>
          <h3>{item.name}</h3>

          <p className="price">₹{item.price}</p>

          <button
            className="add-btn"
            onClick={() => dispatch(addToCart(item))}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </>
  );
}

export default ProductList;

