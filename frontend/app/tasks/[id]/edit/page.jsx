"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { api } from "../../../lib/api";

export default function Edit({ params }) {
  const router = useRouter();
  const { id } = params;

  const [task, setTask] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!id) return;

    api
      .get(`/tasks/${id}`)
      .then((res) => setTask(res.data))
      .catch(() => setError("Failed to load task"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!task.title?.trim()) {
      setError("Title is required");
      return;
    }

    if (!task.description?.trim()) {
      setError("Description is required");
      return;
    }

    setError("");

    await api.put(`/tasks/${id}`, task);

    setShowToast(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1200);
  };

  const handleAuto = async () => {
    if (!task.description?.trim()) {
      setError("Please enter a description for AI categorization");
      return;
    }

    setError("");
    setAiLoading(true);

    try {
      const res = await api.post("/tasks/classify", {
        description: task.description,
      });

      setTask((t) => ({
        ...t,
        priority: res.data.priority,
        status: res.data.status,
      }));
    } catch {
      alert("AI service error");
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500">
        Loading task...
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-red-600">
        Task not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-6 right-6 rounded-md bg-green-600 px-4 py-2 text-sm text-white shadow-md">
          Task updated successfully
        </div>
      )}

      <div className="w-full max-w-2xl rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
        {/* Header */}
        <h1 className="mb-1 text-2xl font-semibold text-slate-800">
          Edit Task
        </h1>
        <p className="mb-6 text-sm text-slate-500">
          Update task details and status
        </p>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Title
            </label>
            <input
              value={task.title}
              onChange={(e) =>
                setTask({ ...task, title: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              rows={4}
              value={task.description}
              onChange={(e) =>
                setTask({ ...task, description: e.target.value })
              }
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Priority & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Priority
              </label>
              <select
                value={task.priority}
                onChange={(e) =>
                  setTask({ ...task, priority: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Status
              </label>
              <select
                value={task.status}
                onChange={(e) =>
                  setTask({ ...task, status: e.target.value })
                }
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="todo">To Do</option>
                <option value="progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          {/* Actions */}
          <div className="flex justify-between pt-4">
            <button
              type="button"
              onClick={handleAuto}
              disabled={aiLoading}
              className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 transition disabled:opacity-60"
            >
              {aiLoading ? "Analyzing..." : "Auto-Categorize with AI"}
            </button>

            <button
              type="submit"
              className="rounded-md bg-blue-600 px-6 py-2 text-sm font-medium text-white hover:bg-blue-700 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
