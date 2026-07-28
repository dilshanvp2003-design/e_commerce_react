test("Total calculation", () => {
  const cart = [
    {
      price: 100,
      quantity: 2,
    },
    {
      price: 50,
      quantity: 1,
    },
  ];

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;

  const shipping = 100;

  const total = subtotal + tax + shipping;

  expect(subtotal).toBe(250);
  expect(tax).toBe(25);
  expect(total).toBe(375);
});