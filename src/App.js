import "./App.css";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <div className="container">
      <h1 className="title">🛒 E-Commerce Cart</h1>

      <div className="wrapper">
        <div className="products">
          <h2 className="section-title">Products</h2>
          <ProductList />
        </div>

        <div className="cart">
          <h2 className="section-title">Shopping Cart</h2>
          <Cart />
        </div>
      </div>
    </div>
  );
}

export default App;