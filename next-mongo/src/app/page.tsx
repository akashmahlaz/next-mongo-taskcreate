// app/tasks/page.jsx
import Link from "next/link";
import { connectToDatabase } from "@/lib/db";
import Task from "@/models/Task";

const TasksPage = async () => {
   await connectToDatabase();
  const tasks = await Task.find();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Task Manager</h1>
      <Link href="/tasks/create-task" className="block mt-4 text-blue-600">
        Create New Task
      </Link>
      <ul className="mt-4">
        {tasks.map((task) => (
          <li key={task._id} className="mb-2 p-4 border rounded">
            <h2 className="font-semibold">{task.title}</h2>
            <p>{task.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TasksPage;
