import cartReducer, {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
} from "../redux/cartSlice";

const product = {
  id: 1,
  name: "Laptop",
  price: 50000,
};

test("Add product", () => {
  const state = cartReducer(
    { cart: [] },
    addToCart(product)
  );

  expect(state.cart.length).toBe(1);
});

test("Remove product", () => {
  const state = cartReducer(
    {
      cart: [
        {
          ...product,
          quantity: 1,
        },
      ],
    },
    removeFromCart(1)
  );

  expect(state.cart.length).toBe(0);
});

test("Increase quantity", () => {
  const state = cartReducer(
    {
      cart: [
        {
          ...product,
          quantity: 1,
        },
      ],
    },
    increaseQty(1)
  );

  expect(state.cart[0].quantity).toBe(2);
});