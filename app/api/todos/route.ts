import { NextResponse } from "next/server";

type Todo = {
  text: string;
  done: boolean;
};

let todos: Todo[] = [];

export async function GET() {
  return NextResponse.json({ todos });
}

export async function POST(request: Request) {
  const body = await request.json();
  todos.push({ text: body.text, done: false });
  return NextResponse.json({ todos });
}

export async function PUT(request: Request) {
  const body = await request.json();
  const index = body.index;

  todos[index].done = !todos[index].done;
  return NextResponse.json({ todos });
}

export async function DELETE(request: Request) {
  const body = await request.json();
  todos.splice(body.index, 1);
  return NextResponse.json({ todos });
}
