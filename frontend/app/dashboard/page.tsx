"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "../lib/api";
import DeleteConfirmModal from "../deleteConfirmation/page";


type Task = {
  _id: string;
  title: string;
  description: string;
  priority: string;
  status: string;
};

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    setDeleting(true);

    await api.delete(`/tasks/${deleteId}`);

    setTasks((prev) => prev.filter((t) => t._id !== deleteId));
    setDeleting(false);
    setDeleteId(null);

    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const statusStyles: Record<string, string> = {
    todo: "bg-gray-100 text-gray-700",
    progress: "bg-blue-100 text-blue-700",
    done: "bg-green-100 text-green-700",
  };

  const priorityStyles: Record<string, string> = {
    low: "bg-slate-100 text-slate-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-6 right-6 z-50 rounded-md bg-green-600 px-4 py-2 text-sm text-white shadow-md">
          Task deleted successfully
        </div>
      )}

      {/* Delete Modal */}
      <DeleteConfirmModal
        open={!!deleteId}
        onCancel={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        loading={deleting}
      />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-slate-800">
            Task Dashboard
          </h1>

          <Link href="/tasks/create">
            <button className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition">
              + Create Task
            </button>
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Title</th>
                <th className="px-4 py-3 text-left font-medium">Description</th>
                <th className="px-4 py-3 text-left font-medium">Priority</th>
                <th className="px-4 py-3 text-left font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200">
              {tasks.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-8 text-center text-slate-500"
                  >
                    No tasks found
                  </td>
                </tr>
              )}

              {tasks.map((task) => (
                <tr key={task._id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-800">
                    {task.title}
                  </td>

                  <td className="px-4 py-3 text-slate-600 max-w-sm truncate">
                    {task.description}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${priorityStyles[task.priority]}`}
                    >
                      {task.priority}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[task.status]}`}
                    >
                      {task.status}
                    </span>
                  </td>

                  <td className="px-4 py-3 text-right space-x-2">
                    <Link href={`/tasks/${task._id}/edit`}>
                      <button className="rounded-md border border-slate-300 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-100 transition">
                        Edit
                      </button>
                    </Link>

                    <button
                      onClick={() => setDeleteId(task._id)}
                      className="rounded-md border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
