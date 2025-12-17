// "use client";

// import { useState } from "react";
// import { api, aiApi } from "../../lib/api";
// import { useRouter } from "next/navigation";

// export default function Create() {
//   const router = useRouter();

//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [priority, setPriority] = useState("low");
//   const [status, setStatus] = useState("todo");

//   const handleCreate = async (e) => {
//     e.preventDefault();
//     await api.post("/tasks", { title, description, priority, status });
//     router.push("/dashboard");
//   };

//   const handleAuto = async () => {
//     try {
//       const res = await aiApi.post("/predict", { description });
//       setPriority(res.data.priority);
//       setStatus(res.data.status);
//     } catch {
//       alert("AI service error");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#F4F2FF] px-4">
//       {/* CARD */}
//       <div className="w-[420px] rounded-2xl bg-white shadow-xl border border-purple-200 p-6">
//         {/* Header */}
//         <h1 className="text-xl font-semibold text-gray-900 text-center">
//           Create Task
//         </h1>
//         <p className="mt-1 mb-6 text-center text-xs text-gray-500">
//           Organize your work beautifully
//         </p>

//         {/* Form */}
//         <form onSubmit={handleCreate} className="space-y-4">
//           {/* Title */}
//           <div>
//             <label className="text-xs font-medium text-gray-700">
//               Title
//             </label>
//             <input
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               required
//               placeholder="Enter task title"
//               className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
//                          focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
//             />
//           </div>

//           {/* Description */}
//           <div>
//             <label className="text-xs font-medium text-gray-700">
//               Description
//             </label>
//             <textarea
//               rows={3}
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Describe the task..."
//               className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm
//                          focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
//             />
//           </div>

//           {/* Priority */}
//           <div>
//             <label className="text-xs font-medium text-gray-700">
//               Priority
//             </label>
//             <select
//               value={priority}
//               onChange={(e) => setPriority(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
//             >
//               <option value="low">Low</option>
//               <option value="medium">Medium</option>
//               <option value="high">High</option>
//             </select>
//           </div>

//           {/* Status */}
//           <div>
//             <label className="text-xs font-medium text-gray-700">
//               Status
//             </label>
//             <select
//               value={status}
//               onChange={(e) => setStatus(e.target.value)}
//               className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
//             >
//               <option value="todo">To Do</option>
//               <option value="progress">In Progress</option>
//               <option value="done">Done</option>
//             </select>
//           </div>

//           {/* Buttons */}
//           <div className="flex gap-2 pt-4">
//             <button
//               type="button"
//               onClick={handleAuto}
//               className="flex-1 rounded-lg border border-purple-300 py-2 text-xs
//                          text-purple-700 hover:bg-purple-50"
//             >
//               Auto-Categorize
//             </button>

//             <button
//               type="submit"
//               className="flex-1 rounded-lg bg-purple-600 py-2 text-xs
//                          font-medium text-white hover:bg-purple-700"
//             >
//               Create
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }




"use client";

import { useState } from "react";
import { api, aiApi } from "../../lib/api";
import { useRouter } from "next/navigation";

export default function Create() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [status, setStatus] = useState("todo");

  const handleCreate = async (e) => {
    e.preventDefault();
    await api.post("/tasks", { title, description, priority, status });
    router.push("/dashboard");
  };

  const handleAuto = async () => {
    try {
      const res = await aiApi.post("/predict", { description });
      setPriority(res.data.priority);
      setStatus(res.data.status);
    } catch { alert("AI error"); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#E5E7EB]">
      {/* Centered Organized Card */}
      <div className="w-full max-w-[450px] bg-white rounded-[24px] shadow-2xl p-10 flex flex-col">
        
        <h1 className="text-2xl font-bold mb-8 text-left text-slate-800">Create Task</h1>

        <form onSubmit={handleCreate} className="space-y-5">
          {/* Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Lorem Ipsum"
              className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400"
              required
            />
          </div>

          {/* AI Helper Button */}
          <button 
            type="button" 
            onClick={handleAuto}
            className="w-full flex items-center justify-center gap-2 py-2 border border-slate-200 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors"
          >
            ✨ Magic Fill (AI)
          </button>

          {/* Grid for Priority and Status */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3 py-3 text-sm bg-white"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full border border-slate-200 rounded-lg px-3 py-3 text-sm bg-white"
              >
                <option value="todo">To Do</option>
                <option value="progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Description</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Type here..."
              className="w-full border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-slate-400 resize-none"
            />
          </div>

          {/* Primary Action Button */}
          <button
            type="submit"
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl mt-4 hover:bg-slate-800 active:scale-[0.98] transition-all"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  );
}