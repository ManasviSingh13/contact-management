"use client";

import { useState } from "react";

export default function TaskItem({ task, refresh }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [desc, setDesc] = useState(task.desc);

  // ✅ DELETE FUNCTION WITH OK POPUP
  const deleteTask = async () => {
    const res = await fetch("/api/tasks", {
      method: "DELETE",
      body: JSON.stringify({ id: task.id }),
    });

    if (res.ok) {
      alert("Task Successfully Deleted ✅"); // 👈 Simple OK Popup
      refresh(); // refresh list
    }
  };

  const updateTask = async () => {
    await fetch("/api/tasks", {
      method: "PUT",
      body: JSON.stringify({ id: task.id, title, desc }),
    });

    setIsEditing(false);
    refresh();
  };

  return (
    <div className="bg-gray-50 p-5 rounded-xl shadow-md flex justify-between items-center hover:shadow-lg transition">

      {isEditing ? (
        <div className="flex gap-3 w-full">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded p-2 flex-1"
          />
          <input
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="border rounded p-2 flex-1"
          />
          <button
            onClick={updateTask}
            className="bg-green-500 text-white px-4 rounded-lg"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <div>
            <h3 className="text-xl font-semibold">{task.title}</h3>
            <p className="text-gray-500">{task.desc}</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Edit
            </button>

            <button
              onClick={deleteTask}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
