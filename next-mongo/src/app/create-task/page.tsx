 
// - app/
//   - tasks/
//     - page.tsx
//     - create-task/page.tsx
//     - api/
//       - tasks/
//         - route.ts
// - models/
//   - Task.ts
// - lib/
//   - db.ts

// app/tasks/create-task/page.jsx
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const CreateTaskPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description }),
    });

    if (response.ok) {
      router.push("/");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Create New Task</h1>
      <form onSubmit={handleSubmit} className="mt-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="block mb-4 p-2 border rounded"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="block mb-4 p-2 border rounded"
        ></textarea>
        <button type="submit" className="p-2 bg-blue-600 text-white rounded">
          Create Task
        </button>
      </form>
    </div>
  );
};

export default CreateTaskPage;