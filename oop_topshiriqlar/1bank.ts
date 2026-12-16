interface BankTransaction {
  type: "deposit" | "withdraw";
  amount: number;
  date: Date;
  balanceAfter: number;
}

class BankAccount {
  #balance = 0;
  #transactions: BankTransaction[] = [];
  readonly owner: string;

  constructor(owner: string, initialBalance = 0) {
    if (!owner.trim()) throw new Error("Hisob egasining ismi bo'sh bo'lmasligi kerak");
    if (initialBalance < 0) throw new Error("Boshlang'ich balans manfiy bo'lmasligi kerak");
    this.owner = owner;
    if (initialBalance > 0) this.deposit(initialBalance);
  }

  #validate(amount: number): void {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error("Summa 0 dan katta bo'lishi kerak");
    }
  }

  deposit(amount: number): void {
    this.#validate(amount);
    this.#balance += amount;
    this.#transactions.push({ type: "deposit", amount, date: new Date(), balanceAfter: this.#balance });
  }

  withdraw(amount: number): void {
    this.#validate(amount);
    if (amount > this.#balance) throw new Error("Balansda yetarli mablag' yo'q");
    this.#balance -= amount;
    this.#transactions.push({ type: "withdraw", amount, date: new Date(), balanceAfter: this.#balance });
  }

  getBalance(): number {
    return this.#balance;
  }

  getTransactions(): BankTransaction[] {
    return this.#transactions.map((t) => ({ ...t }));
  }
}

function expectError(label: string, fn: () => unknown): void {
  try {
    fn();
    console.log(`  ✗ ${label}: xatolik kutilgan edi, lekin chiqmadi`);
  } catch (e) {
    console.log(`  ✓ ${label}: ${(e as Error).message}`);
  }
}

console.log("\n=== 1. BankAccount ===");
const acc = new BankAccount("Ali", 100);
acc.deposit(500);
acc.withdraw(200);
console.log("Balans:", acc.getBalance());
console.log("Tranzaksiyalar:", acc.getTransactions());
expectError("Ortiqcha yechish", () => acc.withdraw(10_000));
expectError("Manfiy summa", () => acc.deposit(-5));
expectError("Nol summa", () => acc.withdraw(0));

export {};
