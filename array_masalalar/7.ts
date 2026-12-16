function masala7(): void {
  const users = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Vali" },
    { id: 1, name: "Ali" },
    { id: 3, name: "Sardor" },
    { id: 2, name: "Vali" },
    { id: 4, name: "Jasur" },
  ];

  const unique = users.filter((u, index, arr) => arr.findIndex((x) => x.id === u.id) === index);
  console.log("7-masala:", unique);
}

masala7();

export {};
