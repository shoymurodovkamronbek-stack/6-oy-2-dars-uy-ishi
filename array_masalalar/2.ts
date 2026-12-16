function masala2(): void {
  const students = [
    { name: "Ali", scores: [80, 90, 70] },
    { name: "Vali", scores: [60, 75, 80] },
    { name: "Sardor", scores: [95, 88, 92] },
    { name: "Jasur", scores: [50, 65, 60] },
    { name: "Aziz", scores: [85, 90, 95] },
  ];

  const withAverage = students.map((s) => ({
    name: s.name,
    average: s.scores.reduce((a, b) => a + b, 0) / s.scores.length,
  }));

  const above80 = withAverage.filter((s) => s.average > 80);
  const best = withAverage.reduce((top, s) => (s.average > top.average ? s : top));
  const totalAverage =
    withAverage.reduce((sum, s) => sum + s.average, 0) / withAverage.length;

  console.log("2-masala:", { withAverage, above80, best, totalAverage });
}

masala2();

export {};
