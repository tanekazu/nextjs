"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

/* 追加 */
export async function addTodo(formData: FormData) {
  const text = formData.get("text");

  if (typeof text !== "string" || text.trim() === "") {
    return;
  }

  await prisma.todo.create({
    data: {
      text: text.trim(),
    },
  });

  revalidatePath("/todos");
}

/* 完了 / 未完了 切り替え */
export async function toggleTodo(formData: FormData) {
  const id = formData.get("id");

  if (typeof id !== "string") {
    throw new Error("Invalid id");
  }

  const todoId = Number(id);

  const todo = await prisma.todo.findUnique({
    where: { id: todoId },
  });

  if (!todo) {
    throw new Error("Todo not found");
  }

  await prisma.todo.update({
    where: { id: todoId },
    data: { done: !todo.done },
  });

  revalidatePath("/todos");
}

/* 削除 */
export async function deleteTodo(formData: FormData) {
  const id = formData.get("id");

  if (typeof id !== "string") {
    throw new Error("Invalid id");
  }

  const todoId = Number(id);

  if (Number.isNaN(todoId)) {
    throw new Error("Invalid id");
  }

  await prisma.todo.delete({
    where: { id: todoId },
  });

  revalidatePath("/todos");
}