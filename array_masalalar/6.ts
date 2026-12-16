function masala6(): void {
  const employees = [
    { name: "Ali", department: "IT", salary: 1200 },
    { name: "Vali", department: "HR", salary: 900 },
    { name: "Sardor", department: "IT", salary: 1800 },
    { name: "Jasur", department: "Marketing", salary: 1100 },
    { name: "Aziz", department: "IT", salary: 1500 },
    { name: "Bobur", department: "HR", salary: 1000 },
  ];

  const itWithBonus = employees
    .filter((e) => e.department === "IT")
    .map((e) => ({ ...e, salary: Math.round(e.salary * 1.1 * 100) / 100 }));

  const above1500 = itWithBonus.filter((e) => e.salary > 1500);
  const topPaid = itWithBonus.reduce((top, e) => (e.salary > top.salary ? e : top));
  const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);

  console.log("6-masala:", { itWithBonus, above1500, topPaid, totalSalary });
}

masala6();

export {};
