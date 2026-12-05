'use client';
import React, { FormEvent, useRef, useState } from 'react';
import { useSensors, useSensor, PointerSensor, KeyboardSensor, DragEndEvent, DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { ITask } from '@/store/project.store';
import { DatePicker, getPriorityLabel } from '../add-project-modal';
import { Plus, Redo2, Undo2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { DoneIconSvg } from '@/components/svg';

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
      className={`relative flex flex-col cursor-grab touch-none items-start justify-between gap-2 rounded-lg border border-gray-200 bg-white  text-sm text-gray-900 shadow-sm hover:shadow-md ${isDragging ? "z-10 opacity-80 shadow-lg" : ""
        }`}
      style={{
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
      }}
    >
      {task.cover && (
        <img src={task.cover} alt={task.name} className="h-40 w-full rounded-t-lg object-cover" />
      )}
      <div className="px-2 py-3 space-y-2">
        <p className="text-[11px] font-semibold text-gray-900">{task.name}</p>
        <p className='text-[10px] text-gray-500'>{new Date(task.createdAt).toLocaleDateString()}</p>


        <div className="flex items-center justify-between ">
          <p className='text-[10px] font-medium border inline-block px-2 py-1 rounded'>{task.branch}</p>
          <p>{getPriorityLabel(task.priority)}</p>
        </div>
      </div>
    </div>
  );
}


function Column({ id, title, children }: { id: Status; title: string; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);
  const formRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!isAddingTask) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setIsAddingTask(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isAddingTask]);

  const handleAddTask = () => {
    setIsAddingTask(false);
  };



  return (
    <section
      ref={setNodeRef}
      className={`flex max-h-120 h-full overflow-y-auto flex-1 shrink-0 basis-56 flex-col gap-2 rounded-xl  px-2 py-2 transition-colors ${isOver ? "bg-blue-100" : "bg-gray-100"
        }`}
    >
      <h2 className="text-sm font-semibold text-gray-700">{title}</h2>
      {children}

      {isAddingTask ? (
        <div ref={formRef} className="border border-neutral-400 bg-white p-2 w-full rounded-lg cursor-pointer flex flex-col gap-2">
          <Input placeholder="What needs to be done?" className="border-0 shadow-none" />

          <div className="flex items-center justify-between">
            <DatePicker value={dueDate} onChange={setDueDate} placeholder="" className="border-0 shadow-none " />

            <div className="bg-primary p-2 rounded-lg">
              <Redo2 size={13}  className="cursor-pointer rotate-180 self-end text-white" />
            </div>
          </div>
        </div>
      ) : (
        <div onClick={() => setIsAddingTask(true)} className="border border-neutral-400 p-2 w-full rounded-lg flex items-center justify-center cursor-pointer">
          <Plus size={13} />
        </div>
      )}
    </section>
  );
}

const Board = ({ tasks }: { tasks: ITask[] }) => {
  const [title, setTitle] = useState("");
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));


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



      <DndContext id="kanban" sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex gap-4  pb-2">
          {COLUMNS.map((col) => {
            const items = tasks.filter((t) => t.status === col.id);
            return (
              <Column key={col.id} id={col.id} title={`${col.title} (${items.length})`}>
                {items.map((task: ITask) => (
                  <Card key={task.id} task={task} onDelete={() => { }} />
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