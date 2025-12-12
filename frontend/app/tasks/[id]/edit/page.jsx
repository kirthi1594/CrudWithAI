"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../lib/api";

export default function Edit({ params }) {
  const router = useRouter();
  const { id } = params;
  const [task, setTask] = useState(null);

  useEffect(() => {
    if (!id) return;
    api.get(`/tasks/${id}`).then(res => setTask(res.data));
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();
    await api.put(`/tasks/${id}`, task);
    router.push("/dashboard");
  };

  const handleAuto = async () => {
    try {
      const res = await api.post("/tasks/classify", { description: task.description });
      setTask(t => ({ ...t, priority: res.data.priority, status: res.data.status }));
    } catch (err) { alert("AI error"); }
  };

  if (!task) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>Edit Task</h1>
      <form onSubmit={handleSave}>
        <label>Title</label>
        <input value={task.title} onChange={(e)=>setTask({...task, title: e.target.value})} required />
        <label>Description</label>
        <textarea value={task.description} onChange={(e)=>setTask({...task, description: e.target.value})} rows={4} />
        <label>Priority</label>
        <select value={task.priority} onChange={(e)=>setTask({...task, priority: e.target.value})}>
          <option value="high">high</option>
          <option value="medium">medium</option>
          <option value="low">low</option>
        </select>
        <label>Status</label>
        <select value={task.status} onChange={(e)=>setTask({...task, status: e.target.value})}>
          <option value="todo">todo</option>
          <option value="progress">progress</option>
          <option value="done">done</option>
        </select>
        <div style={{ marginTop: 8 }}>
          <button type="button" onClick={handleAuto}>Auto-Categorize using AI</button>
          <button type="submit" style={{ marginLeft: 8 }}>Save</button>
        </div>
      </form>
    </div>
  );
}