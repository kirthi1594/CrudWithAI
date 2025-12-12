"use client";

import { useState } from "react";
import { api } from "../../lib/api";
import { useRouter } from "next/navigation";

export default function Create() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [status, setStatus] = useState("todo");
  const router = useRouter();

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post("/tasks", { title, description, priority, status });
    router.push("/dashboard");
  };

  const handleAuto = async () => {
    try {
      const res = await api.post("/tasks/classify", { description });
      setPriority(res.data.priority);
      setStatus(res.data.status);
    } catch (err) {
      alert("AI service error");
    }
  };

  return (
    <div className="container">
      <h1>Create Task</h1>
      <form onSubmit={handleCreate}>
        <label>Title</label>
        <input value={title} onChange={(e)=>setTitle(e.target.value)} required />
        <label>Description</label>
        <textarea value={description} onChange={(e)=>setDescription(e.target.value)} rows={4} />
        <div style={{ display:"flex", gap: 8 }}>
          <div style={{ flex:1 }}>
            <label>Priority</label>
            <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
              <option value="high">high</option>
              <option value="medium">medium</option>
              <option value="low">low</option>
            </select>
          </div>
          <div style={{ flex:1 }}>
            <label>Status</label>
            <select value={status} onChange={(e)=>setStatus(e.target.value)}>
              <option value="todo">todo</option>
              <option value="progress">progress</option>
              <option value="done">done</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: 8 }}>
          <button type="button" onClick={handleAuto}>Auto-Categorize using AI</button>
          <button type="submit" style={{ marginLeft: 8 }}>Create</button>
        </div>
      </form>
    </div>
  );
}