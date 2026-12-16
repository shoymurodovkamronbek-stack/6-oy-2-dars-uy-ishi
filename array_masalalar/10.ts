function masala10(): void {
  const products = [
    { name: "iPhone", category: "phone", price: 1200 },
    { name: "Samsung", category: "phone", price: 900 },
    { name: "MacBook", category: "laptop", price: 1800 },
    { name: "Dell", category: "laptop", price: 1400 },
    { name: "AirPods", category: "audio", price: 250 },
    { name: "Sony", category: "audio", price: 300 },
  ];

  const byCategory = products.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + p.price;
    return acc;
  }, {});

  console.log("10-masala:", byCategory); // { phone: 2100, laptop: 3200, audio: 550 }
}

masala10();

export {};
