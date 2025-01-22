// app/api/tasks/route.js
import { connectToDatabase } from "@/lib/db";
import Task from "@/models/Task";

export async function POST(req : Request) {
  try {
    await connectToDatabase();
    const { title, description } = await req.json();

    // Data validation (using Mongoose schema)
    const taskData = { title, description }; 
    const task = await Task.create(taskData); 

    return new Response(JSON.stringify(task), { status: 201 });
  } catch (error) {
    console.error("Error creating task:", error); 
    return new Response(JSON.stringify({ error: error.message }), { status: 500 }); 
  }
}

export async function GET(req : Request) {
  try {
    await connectToDatabase();
    const tasks = await Task.find();
    return new Response(JSON.stringify(tasks), { status: 200 });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}