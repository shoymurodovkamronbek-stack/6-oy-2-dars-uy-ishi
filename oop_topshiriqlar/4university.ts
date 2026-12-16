abstract class Person {
  constructor(public readonly name: string, public readonly age: number) {
    if (age <= 0) throw new Error("Yosh musbat bo'lishi kerak");
  }
  abstract getInfo(): string;
}

class Student extends Person {
  readonly subjects: string[] = [];
  constructor(name: string, age: number, public readonly studentId: string) {
    super(name, age);
  }
  addSubject(subject: string): void {
    if (this.subjects.includes(subject)) throw new Error(`"${subject}" fani allaqachon qo'shilgan`);
    this.subjects.push(subject);
  }
  override getInfo(): string {
    return `Talaba: ${this.name}, ${this.age} yosh, ID: ${this.studentId}, fanlar: ${this.subjects.join(", ") || "yo'q"}`;
  }
}

class Teacher extends Person {
  readonly subjects: string[] = [];
  constructor(name: string, age: number, public salary: number) {
    super(name, age);
  }
  addSubject(subject: string): void {
    if (this.subjects.includes(subject)) throw new Error(`"${subject}" fani allaqachon qo'shilgan`);
    this.subjects.push(subject);
  }
  override getInfo(): string {
    return `O'qituvchi: ${this.name}, ${this.age} yosh, maosh: $${this.salary}, fanlar: ${this.subjects.join(", ") || "yo'q"}`;
  }
}

class Course {
  #students: Student[] = [];
  #teacher: Teacher | null = null;
  constructor(public readonly name: string) {}

  addStudent(student: Student): void {
    if (this.#students.some((s) => s.studentId === student.studentId)) {
      throw new Error(`${student.name} bu kursga allaqachon qo'shilgan`);
    }
    this.#students.push(student);
  }

  removeStudent(studentId: string): void {
    const index = this.#students.findIndex((s) => s.studentId === studentId);
    if (index === -1) throw new Error("Talaba kursda topilmadi");
    this.#students.splice(index, 1);
  }

  setTeacher(teacher: Teacher): void {
    this.#teacher = teacher;
  }

  getStudents(): Student[] {
    return [...this.#students];
  }

  getCourseInfo(): string {
    return `Kurs: ${this.name} | O'qituvchi: ${this.#teacher?.name ?? "tayinlanmagan"} | Talabalar: ${
      this.#students.map((s) => s.name).join(", ") || "yo'q"
    }`;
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

console.log("\n=== 4. Universitet ===");
const student1 = new Student("Sardor", 20, "S-001");
const student2 = new Student("Jasur", 21, "S-002");
const teacher = new Teacher("Aziz", 40, 2000);
student1.addSubject("Algebra");
teacher.addSubject("TypeScript");
const course = new Course("TypeScript asoslari");
course.setTeacher(teacher);
course.addStudent(student1);
course.addStudent(student2);
expectError("Takroriy talaba", () => course.addStudent(student1));
const people: Person[] = [student1, teacher];
people.forEach((p) => console.log(p.getInfo()));
console.log(course.getCourseInfo());

export {};
