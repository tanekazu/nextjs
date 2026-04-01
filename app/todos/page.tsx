import { prisma } from "@/lib/prisma";
import { addTodo, toggleTodo, deleteTodo } from "./actions";

export default async function TodoPage() {
  const todos = await prisma.todo.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-zinc-100 flex items-center justify-center">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-6 space-y-6">

        {/* タイトル */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold">✅ ToDo App</h1>
          <p className="text-sm text-gray-500">
            Next.js / Server Actions / Prisma
          </p>
        </div>

        {/* 追加フォーム */}
        <form action={addTodo}>
          <div className="flex gap-2">
            <input
              name="text"
              placeholder="やることを入力"
              className="flex-1 rounded-lg border px-3 py-2"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"
            >
              追加
            </button>
          </div>
        </form>

        {/* ===== テーブル ===== */}
        <div className="overflow-hidden rounded-lg border">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-zinc-100 border-b">
                <th className="w-20 p-3 text-center font-semibold border-r">
                  完了
                </th>
                <th className="p-3 text-left font-semibold border-r">
                  やること
                </th>
                <th className="w-20 p-3 text-center font-semibold">
                  削除
                </th>
              </tr>
            </thead>

            <tbody>
              {todos.map((todo) => (
                <tr
                  key={todo.id}
                  className="border-b hover:bg-zinc-50 transition-colors"
                >
                  {/* 完了 */}
                  <td className="p-2 text-center border-r">
                    <form action={toggleTodo}>
                      <input type="hidden" name="id" value={todo.id} />
                      <button type="submit" className="text-lg">
                        {todo.done ? "✅" : "⬜"}
                      </button>
                    </form>
                  </td>

                  {/* やること */}
                  <td
                    className={`p-2 border-r ${
                      todo.done ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {todo.text}
                  </td>

                  {/* 削除 */}
                  <td className="p-2 text-center">
                    <form action={deleteTodo}>
                      <input type="hidden" name="id" value={todo.id} />
                      <button
                        type="submit"
                        className="text-red-500 hover:underline text-sm"
                      >
                        削除
                      </button>
                    </form>
                  </td>
                </tr>
              ))}

              {todos.length === 0 && (
                <tr>
                  <td colSpan={3} className="p-6 text-center text-gray-400">
                    ToDoがまだありません
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </main>
  );
}