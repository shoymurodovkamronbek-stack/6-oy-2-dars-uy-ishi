function masala8(): void {
  const orders = [
    {
      id: 1,
      user: "Ali",
      products: [
        { name: "Phone", price: 1000, quantity: 1 },
        { name: "Mouse", price: 50, quantity: 2 },
      ],
    },
    {
      id: 2,
      user: "Vali",
      products: [
        { name: "Laptop", price: 1500, quantity: 1 },
        { name: "Keyboard", price: 100, quantity: 2 },
      ],
    },
    { id: 3, user: "Sardor", products: [{ name: "Monitor", price: 400, quantity: 2 }] },
  ];

  const totals = orders.map((o) => ({
    id: o.id,
    user: o.user,
    total: o.products.reduce((sum, p) => sum + p.price * p.quantity, 0),
  }));

  const biggest = totals.reduce((top, o) => (o.total > top.total ? o : top));
  const totalSales = totals.reduce((sum, o) => sum + o.total, 0);
  const above1000 = totals.filter((o) => o.total > 1000);

  console.log("8-masala:", { totals, biggest, totalSales, above1000 });
}

masala8();

export {};
