import { NextResponse } from "next/server";
import { todoStore } from "@/lib/todoStore";

// GET counts for all todo statuses
export async function GET() {
  try {
    const allTodos = todoStore.getAllTodos();

    const counts = {
      all: allTodos.length,
      pending: allTodos.filter((todo) => !todo.completed).length,
      completed: allTodos.filter((todo) => todo.completed).length,
    };

    return NextResponse.json(counts);
  } catch (error) {
    console.error("Error fetching todo counts:", error);
    return NextResponse.json(
      { error: "Failed to fetch todo counts" },
      { status: 500 }
    );
  }
}
