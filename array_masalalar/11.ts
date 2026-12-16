interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

function masala11(): void {
  const todos: Todo[] = [
    { id: 1, title: "HTML o'rganish", completed: true },
    { id: 2, title: "CSS o'rganish", completed: false },
    { id: 3, title: "JavaScript o'rganish", completed: false },
    { id: 4, title: "Node.js o'rganish", completed: false },
  ];

  const addTodo = (title: string): Todo => {
    const nextId = todos.reduce((max, t) => Math.max(max, t.id), 0) + 1;
    const todo: Todo = { id: nextId, title, completed: false };
    todos.splice(todos.length, 0, todo); // splice bilan oxiriga qo'shish
    return todo;
  };

  const deleteTodo = (id: number): void => {
    const found = todos.find((t) => t.id === id);
    if (!found) throw new Error(`ID ${id} li todo topilmadi`);
    todos.splice(todos.indexOf(found), 1);
  };

  const updateTodo = (id: number, newTitle: string): void => {
    const found = todos.find((t) => t.id === id);
    if (!found) throw new Error(`ID ${id} li todo topilmadi`);
    found.title = newTitle;
  };

  const completeTodo = (id: number): void => {
    const found = todos.find((t) => t.id === id);
    if (!found) throw new Error(`ID ${id} li todo topilmadi`);
    found.completed = true;
  };

  addTodo("React o'rganish");
  deleteTodo(2);
  updateTodo(3, "TypeScript o'rganish");
  completeTodo(4);
  console.log("11-masala:", todos);
}

masala11();

export {};
