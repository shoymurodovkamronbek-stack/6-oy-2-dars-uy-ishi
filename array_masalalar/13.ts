function masala13(): void {
  const students = [
    { name: "Ali", courses: ["JS", "Node", "React"] },
    { name: "Vali", courses: ["HTML", "CSS", "JS"] },
    { name: "Sardor", courses: ["JS", "Node", "MongoDB"] },
    { name: "Jasur", courses: ["HTML", "CSS"] },
  ];

  const byCourse = (course: string): string[] =>
    students.filter((s) => s.courses.includes(course)).map((s) => s.name);

  const jsStudents = byCourse("JS");
  const nodeStudents = byCourse("Node");
  const mongoStudent = students.find((s) => s.courses.includes("MongoDB"));
  const uniqueCourses = students
    .flatMap((s) => s.courses)
    .filter((c, i, arr) => arr.indexOf(c) === i);

  console.log("13-masala:", { jsStudents, nodeStudents, mongoStudent, uniqueCourses });
}

masala13();

export {};
