function getPage<T>(items: T[], page: number, limit: number): T[] {
  if (page < 1 || limit < 1) throw new Error("page va limit 1 dan kichik bo'lmasligi kerak");
  const start = (page - 1) * limit;
  return items.slice(start, start + limit);
}

function masala5(): void {
  const products = Array.from({ length: 12 }, (_, i) => `Product ${i + 1}`);
  console.log("5-masala:", {
    page1: getPage(products, 1, 5),
    page2: getPage(products, 2, 5),
    page3: getPage(products, 3, 5),
  });
}

masala5();

export {};
