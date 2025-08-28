import { NextResponse } from "next/server";
import { todoStore } from "@/lib/todoStore";

// Using GET to fetch a single todo by ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const todo = todoStore.getTodoById(parseInt(id));

    if (!todo) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    return NextResponse.json(todo);
  } catch (error) {
    console.error("Error fetching todo:", error);
    return NextResponse.json(
      { error: "Failed to fetch todo" },
      { status: 500 }
    );
  }
}

// Using PUT to update a todo
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { title, completed, userId } = body;

    const updatedTodo = todoStore.updateTodo(parseInt(id), {
      ...(title !== undefined && { title: title.trim() }),
      ...(completed !== undefined && { completed }),
      ...(userId !== undefined && { userId }),
    });

    if (!updatedTodo) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    return NextResponse.json(updatedTodo);
  } catch (error) {
    console.error("Error updating todo:", error);
    return NextResponse.json(
      { error: "Failed to update todo" },
      { status: 500 }
    );
  }
}

// Using DELETE to delete a todo
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const deletedTodo = todoStore.deleteTodo(parseInt(id));

    if (!deletedTodo) {
      return NextResponse.json({ error: "Todo not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Todo deleted successfully",
      todo: deletedTodo,
    });
  } catch (error) {
    console.error("Error deleting todo:", error);
    return NextResponse.json(
      { error: "Failed to delete todo" },
      { status: 500 }
    );
  }
}
