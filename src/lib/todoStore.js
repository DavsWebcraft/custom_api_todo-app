let todos = [
  {
    id: 1,
    title: "Learn Next.js",
    completed: false,
    userId: 1,
    createdAt: "2024-01-01T00:00:00.000Z",
  },
  {
    id: 2,
    title: "Build a todo app",
    completed: true,
    userId: 1,
    createdAt: "2024-01-02T00:00:00.000Z",
  },
  {
    id: 3,
    title: "Deploy to Vercel",
    completed: false,
    userId: 1,
    createdAt: "2024-01-03T00:00:00.000Z",
  },
  {
    id: 4,
    title: "Start working on final task",
    completed: false,
    userId: 1,
    createdAt: "2024-01-03T00:00:00.000Z",
  },
];

let nextId = 5;

export const todoStore = {
  getAllTodos() {
    return [...todos];
  },

  getTodoById(id) {
    return todos.find((todo) => todo.id === id);
  },

  createTodo(todoData) {
    const newTodo = {
      id: nextId++,
      ...todoData,
      createdAt: new Date().toISOString(),
    };
    todos.unshift(newTodo);
    return newTodo;
  },

  updateTodo(id, updates) {
    const todoIndex = todos.findIndex((todo) => todo.id === id);
    if (todoIndex === -1) {
      return null;
    }

    const updatedTodo = {
      ...todos[todoIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };

    todos[todoIndex] = updatedTodo;
    return updatedTodo;
  },

  deleteTodo(id) {
    const todoIndex = todos.findIndex((todo) => todo.id === id);
    if (todoIndex === -1) {
      return null;
    }

    const deletedTodo = todos[todoIndex];
    todos.splice(todoIndex, 1);
    return deletedTodo;
  },

  getTodosWithFilter(page = 1, limit = 10, status = "all") {
    let filteredTodos = [...todos];

    if (status === "pending") {
      filteredTodos = filteredTodos.filter((todo) => !todo.completed);
    } else if (status === "completed") {
      filteredTodos = filteredTodos.filter((todo) => todo.completed);
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedTodos = filteredTodos.slice(startIndex, endIndex);
    const total = filteredTodos.length;
    const totalPages = Math.ceil(total / limit);

    return {
      data: paginatedTodos,
      total,
      page,
      limit,
      totalPages,
    };
  },
};
