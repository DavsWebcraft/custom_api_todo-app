const API_BASE_URL = "/api";

export const todoApi = {
  // Fetching todos
  async getTodos(page = 1, limit = 10, status = "all") {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(status !== "all" && { status }),
      });

      const response = await fetch(`${API_BASE_URL}/todos?${params}`);

      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching todos:", error);
      throw new Error("Failed to fetch todos");
    }
  },

  // To create a new todo
  async createTodo(todo) {
    try {
      const response = await fetch(`${API_BASE_URL}/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(todo),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create todo");
      }

      return await response.json();
    } catch (error) {
      console.error("Error creating todo:", error);
      throw error;
    }
  },

  // Updating an existing todo
  async updateTodo(id, updates) {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update todo");
      }

      return await response.json();
    } catch (error) {
      console.error("Error updating todo:", error);
      throw error;
    }
  },

  // To delete a todo
  async deleteTodo(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete todo");
      }

      return await response.json();
    } catch (error) {
      console.error("Error deleting todo:", error);
      throw error;
    }
  },

  // Getting a single todo by ID
  async getTodoById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/${id}`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch todo");
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching todo:", error);
      throw error;
    }
  },

  // Get counts for all todo statuses
  async getTodoCounts() {
    try {
      const response = await fetch(`${API_BASE_URL}/todos/counts`);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch todo counts");
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching todo counts:", error);
      throw error;
    }
  },
};
