class Vehicle {
  constructor(
    public readonly brand: string,
    public readonly model: string,
    protected readonly pricePerDay: number
  ) {
    if (pricePerDay <= 0) throw new Error("Kunlik narx 0 dan katta bo'lishi kerak");
  }

  calculatePrice(days: number): number {
    return this.pricePerDay * days;
  }

  rent(days: number): string {
    if (!Number.isInteger(days) || days <= 0) throw new Error("Kunlar soni musbat butun son bo'lishi kerak");
    const total = this.calculatePrice(days);
    return `${this.constructor.name}: ${this.brand} ${this.model} — ${days} kun uchun $${total}`;
  }
}

class Car extends Vehicle {
  override calculatePrice(days: number): number {
    return this.pricePerDay * days; 
  }
}

class Motorcycle extends Vehicle {
  override calculatePrice(days: number): number {
    return this.pricePerDay * days * 0.9;
  }
}

class Truck extends Vehicle {
  override calculatePrice(days: number): number {
    return this.pricePerDay * days * 1.2; 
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

console.log("\n=== 2. Vehicle ===");
const vehicles: Vehicle[] = [
  new Car("Chevrolet", "Malibu", 100),
  new Motorcycle("Yamaha", "R6", 100),
  new Truck("Isuzu", "NPR", 100),
];
vehicles.forEach((v) => console.log(v.rent(3)));
expectError("Notogri kunlar", () => vehicles[0].rent(0));

export {};
