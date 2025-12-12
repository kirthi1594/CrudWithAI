"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const router = useRouter();

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleDelete = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks(t => t.filter(x => x._id !== id));
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <div style={{ marginBottom: 12 }}>
        <Link href="/tasks/create"><button>Create Task</button></Link>
      </div>
      {tasks.map(t => (
        <div key={t._id} className="task">
          <h3>{t.title}</h3>
          <p>{t.description}</p>
          <small>Priority: {t.priority} | Status: {t.status}</small>
          <div style={{ marginTop: 8 }}>
            <Link href={`/tasks/${t._id}/edit`}><button>Edit</button></Link>
            <button onClick={() => handleDelete(t._id)} style={{ marginLeft: 8 }}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}