"use client";

import { useState } from "react";

export default function PostPage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/hello", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    const data = await res.json();
    setResult(data.received);
  }

  return (
    <main className="p-8 space-y-4">
      <h1 className="text-xl font-bold">POST テスト</h1>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="文字を入力"
          className="border border-gray-300 px-3 py-2 rounded w-64"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          送信
        </button>
      </form>

      {result && (
        <p className="text-green-700">
          APIからの返事: {result}
        </p>
      )}
    </main>
  );
}