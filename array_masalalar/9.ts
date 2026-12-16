function mostFrequent(numbers: number[]): number | undefined {
  const counts = numbers.reduce<Record<number, number>>((acc, n) => {
    acc[n] = (acc[n] ?? 0) + 1;
    return acc;
  }, {});

  let best: number | undefined;
  let bestCount = 0;
  Object.entries(counts).forEach(([num, count]) => {
    if (count > bestCount) {
      best = Number(num);
      bestCount = count;
    }
  });
  return best;
}

function masala9(): void {
  const numbers = [5, 2, 8, 5, 3, 2, 5, 9, 8, 2, 5, 7, 8];
  console.log("9-masala:", mostFrequent(numbers)); // 5
}

masala9();

export {};
