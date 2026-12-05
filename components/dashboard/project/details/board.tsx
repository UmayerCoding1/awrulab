'use client';
import React, { FormEvent, useState } from 'react';
import { useSensors, useSensor, PointerSensor, KeyboardSensor, DragEndEvent, DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { ITask } from '@/store/project.store';

const COLUMNS = [
  { id: "todo", title: "To Do" },
  { id: "in_progress", title: "In Progress" },
  { id: "in_review", title: "In Review" },
  { id: "completed", title: "Completed" },
] as const;

type Status = (typeof COLUMNS)[number]["id"];




function Card({ task, onDelete }: { task: ITask; onDelete: (id: string) => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`relative flex cursor-grab touch-none items-start justify-between gap-2 rounded-lg border border-gray-200 bg-white p-3 text-sm text-gray-900 shadow-sm hover:shadow-md ${
        isDragging ? "z-10 opacity-80 shadow-lg" : ""
      }`}
      style={{
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
      }}
    >
      <span>{task.category}</span>
      <button
        aria-label={`Delete ${task.name}`}
        className="cursor-pointer text-gray-400 hover:text-red-500"
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={() => onDelete(task.id)}
      >
        ✕
      </button>
    </div>
  );
}


function Column({ id, title, children }: { id: Status; title: string; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <section
      ref={setNodeRef}
      className={`flex max-h-120 h-full overflow-y-auto flex-1 shrink-0 basis-56 flex-col gap-2 rounded-xl  px-2 py-2 transition-colors ${
        isOver ? "bg-blue-100" : "bg-gray-100"
      }`}
    >
      <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
      {children}
      s
    </section>
  );
}

const Board = ({tasks}: {tasks: ITask[]}) => {
  const [title, setTitle] = useState("");
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));
console.log('board tasks : ', tasks);

  function handleDragEnd({ active, over }: DragEndEvent) {
    if (!over) return;
    const status = over.id as Status;
    // setTasks((prev) => prev.map((t) => (t.id === active.id ? { ...t, status } : t)));
  }

  function addTask(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    // setTasks((prev) => [...prev, { id: crypto.randomUUID(), name: title.trim(), status: "todo" }]);
    setTitle("");
  }

  // const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));
  return (
     <main className="max-h-150 h-full bg-white p-6 ">
      <form onSubmit={addTask} className="mb-4 flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task"
          className="w-full max-w-xs rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Add
        </button>
      </form>

      <DndContext id="kanban" sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex gap-4  pb-2">
          {COLUMNS.map((col) => {
            const items = tasks.filter((t) => t.status === col.id);
            return (
              <Column key={col.id} id={col.id} title={`${col.title} (${items.length})`}>
                {items.map((task) => (
                  <Card key={task.id} task={task} onDelete={() => {}} />
                ))}
              </Column>
            );
          })}
        </div>
        
      </DndContext>
    </main>
  )
}

export default Board