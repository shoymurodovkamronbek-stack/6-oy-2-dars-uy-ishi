function masala14(): void {
  type Transaction = { type: "deposit" | "withdraw"; amount: number };
  const transactions: Transaction[] = [
    { type: "deposit", amount: 1000 },
    { type: "withdraw", amount: 300 },
    { type: "deposit", amount: 500 },
    { type: "withdraw", amount: 200 },
    { type: "deposit", amount: 700 },
    { type: "withdraw", amount: 150 },
  ];

  const balance = transactions.reduce(
    (bal, t) => (t.type === "deposit" ? bal + t.amount : bal - t.amount),
    0
  );
  const deposits = transactions.filter((t) => t.type === "deposit");
  const withdrawals = transactions.filter((t) => t.type === "withdraw");
  const sum = (list: Transaction[]) => list.reduce((s, t) => s + t.amount, 0);
  const biggest = transactions.reduce((top, t) => (t.amount > top.amount ? t : top));

  console.log("14-masala:", {
    balance,
    deposits,
    withdrawals,
    totalDeposit: sum(deposits),
    totalWithdraw: sum(withdrawals),
    biggest,
  });
}

masala14();

export {};
