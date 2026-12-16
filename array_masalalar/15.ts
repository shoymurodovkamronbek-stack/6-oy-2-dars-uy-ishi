interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}
interface Order15 {
  id: number;
  customer: string;
  status: "completed" | "cancelled";
  items: OrderItem[];
}

function masala15(): void {
  const orders: Order15[] = [
    {
      id: 1,
      customer: "Ali",
      status: "completed",
      items: [
        { name: "Laptop", price: 1500, quantity: 1 },
        { name: "Mouse", price: 50, quantity: 2 },
      ],
    },
    { id: 2, customer: "Vali", status: "cancelled", items: [{ name: "Phone", price: 1000, quantity: 1 }] },
    {
      id: 3,
      customer: "Sardor",
      status: "completed",
      items: [
        { name: "Monitor", price: 400, quantity: 2 },
        { name: "Keyboard", price: 100, quantity: 1 },
      ],
    },
    {
      id: 4,
      customer: "Ali",
      status: "completed",
      items: [
        { name: "Phone", price: 1200, quantity: 1 },
        { name: "AirPods", price: 200, quantity: 2 },
      ],
    },
  ];

  const completed = orders.filter((o) => o.status === "completed");

  const orderTotals = completed.map((o) => ({
    id: o.id,
    customer: o.customer,
    total: o.items.reduce((s, i) => s + i.price * i.quantity, 0),
  }));

  const maxTotal = Math.max(...orderTotals.map((o) => o.total));
  const mostExpensiveOrder = orderTotals.find((o) => o.total === maxTotal);

  const totalRevenue = orderTotals.reduce((s, o) => s + o.total, 0);

  const spendingByCustomer = orderTotals.reduce<Record<string, number>>((acc, o) => {
    acc[o.customer] = (acc[o.customer] ?? 0) + o.total;
    return acc;
  }, {});

  const topCustomer = Object.entries(spendingByCustomer).reduce((top, entry) =>
    entry[1] > top[1] ? entry : top
  )[0];

  const soldByProduct: Record<string, number> = {};
  completed.forEach((o) =>
    o.items.forEach((i) => {
      soldByProduct[i.name] = (soldByProduct[i.name] ?? 0) + i.quantity;
    })
  );

  const maxSold = Math.max(...Object.values(soldByProduct));
  const tiedTopProducts = Object.keys(soldByProduct).filter((n) => soldByProduct[n] === maxSold);
  const topProduct = Object.entries(soldByProduct).reduce((top, e) => (e[1] >= top[1] ? e : top))[0];

  const above1000 = orderTotals.filter((o) => o.total > 1000);

  const analytics = {
    totalOrders: completed.length,
    totalRevenue,
    mostExpensiveOrder: maxTotal,
    topCustomer,
    topProduct,
  };

  console.log("15-masala:", {
    orderTotals,
    mostExpensiveOrder,
    spendingByCustomer,
    soldByProduct,
    tiedTopProducts,
    above1000,
    analytics,
  });
}

masala15();

export {};
