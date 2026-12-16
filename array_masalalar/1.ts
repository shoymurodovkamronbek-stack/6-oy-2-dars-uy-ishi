interface Product1 {
  id: number;
  name: string;
  price: number;
  category: string;
}

function masala1(): void {
  const products: Product1[] = [
    { id: 1, name: "iPhone 15", price: 1200, category: "phone" },
    { id: 2, name: "MacBook Air", price: 1500, category: "laptop" },
    { id: 3, name: "AirPods", price: 200, category: "audio" },
    { id: 4, name: "Samsung S24", price: 1000, category: "phone" },
    { id: 5, name: "Dell XPS", price: 1800, category: "laptop" },
    { id: 6, name: "Sony WH", price: 350, category: "audio" },
  ];

  // 1-2. $1000 dan yuqori, faqat name va price
  const expensive = products
    .filter((p) => p.price > 1000)
    .map(({ name, price }) => ({ name, price }));

  // 3. Eng qimmat mahsulot (find orqali)
  const maxPrice = Math.max(...products.map((p) => p.price));
  const mostExpensive = products.find((p) => p.price === maxPrice);

  // 4. Umumiy narx
  const totalPrice = products.reduce((sum, p) => sum + p.price, 0);

  console.log("1-masala:", { expensive, mostExpensive, totalPrice });
}

masala1();

export {};
