import { NextResponse } from "next/server";
import { todoStore } from "@/lib/todoStore";

// Using GET to fetch all todos with pagination
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 10;
    const status = searchParams.get("status") || "all"; // all todos ('all', 'pending', and 'completed')

    const result = todoStore.getTodosWithFilter(page, limit, status);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching todos:", error);
    return NextResponse.json(
      { error: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

// Using POST to create a new todo
export async function POST(request) {
  try {
    const body = await request.json();
    const { title, completed = false, userId = 1 } = body;

    if (!title || title.trim() === "") {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const newTodo = todoStore.createTodo({
      title: title.trim(),
      completed,
      userId,
    });

    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    console.error("Error creating todo:", error);
    return NextResponse.json(
      { error: "Failed to create todo" },
      { status: 500 }
    );
  }
}
