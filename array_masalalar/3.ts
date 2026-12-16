function masala3(): void {
  const cart = [
    { name: "Laptop", price: 1200, quantity: 2 },
    { name: "Mouse", price: 50, quantity: 3 },
    { name: "Keyboard", price: 100, quantity: 1 },
    { name: "Monitor", price: 400, quantity: 2 },
  ];

  const totals = cart.map((i) => ({ name: i.name, total: i.price * i.quantity }));
  const cartTotal = totals.reduce((sum, i) => sum + i.total, 0);
  const comparison =
    cartTotal > 3000 ? "3000 dan katta" : cartTotal < 3000 ? "3000 dan kichik" : "aynan 3000";
  const biggest = totals.reduce((top, i) => (i.total > top.total ? i : top));

  console.log("3-masala:", { totals, cartTotal, comparison, biggest });
}

masala3();

export {};
