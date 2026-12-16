function masala4(): void {
  const users: string[] = ["Ali", "Vali", "Sardor", "Jasur", "Aziz", "Bobur"];

  // 1. "Sardor" ni o'chirish
  const sardorIndex = users.indexOf("Sardor");
  users.splice(sardorIndex, 1);

  // 2. "Sardor" o'rniga "Temur" qo'shish (xuddi shu joyga)
  users.splice(sardorIndex, 0, "Temur");

  // 3. Boshiga "Hasan"
  users.splice(0, 0, "Hasan");

  // 4. Oxiridan 2 tasini o'chirish
  users.splice(-2, 2);

  // 5. "Ali" va "Vali" orasiga "Karim"
  users.splice(users.indexOf("Ali") + 1, 0, "Karim");

  console.log("4-masala:", users);
  // ["Hasan", "Ali", "Karim", "Vali", "Temur", "Jasur"]
}

masala4();

export {};
