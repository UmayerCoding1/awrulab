'use client';
import React, { FormEvent, useEffect, useRef, useState } from 'react';
import { useSensors, useSensor, PointerSensor, KeyboardSensor, DragEndEvent, DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { ITask, useProjectStore } from '@/store/project.store';
import { DatePicker, getPriorityLabel } from '../add-project-modal';
import { Plus, Redo2, Trash2, Undo2, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card as CardUI, CardContent } from '@/components/ui/card';
import { DoneIconSvg } from '@/components/svg';
import { generateBranch } from '..';
import axiosInstance, { ApiResponse } from '@/lib/axios';
import { useProjectById } from '@/hooks/useProject';
import { useToast } from '@/provider/toster-provider';
import { useParams, useSearchParams } from 'next/navigation';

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
    <CardUI
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`relative flex flex-col cursor-grab touch-none items-start justify-between gap-2 group ${isDragging ? "z-10 opacity-80 shadow-lg" : ""
        }`}
      style={{
        transform: transform ? `translate(${transform.x}px, ${transform.y}px)` : undefined,
      }}
    >
      {task.cover && (
        <img src={task.cover} alt={task.name} className="h-40 w-full rounded-t-lg object-cover" />
      )}
      <CardContent className="px-2 py-3 space-y-2 w-full">
        <p className="text-sm font-medium text-card-foreground">{task.name}</p>
        <p className='text-xs text-muted-foreground'>{new Date(task.createdAt).toLocaleDateString()}</p>


        <div className="flex items-center justify-between ">
          <p className='text-xs font-medium border inline-block px-2 py-1 rounded bg-accent text-accent-foreground'>{task.branch}</p>
          <p>{getPriorityLabel(task.priority)}</p>
        </div>
      </CardContent>

      <Button
        type="button"
        variant="ghost"
        size="icon-xs"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(task.id);
        }}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity text-destructive hover:bg-destructive/10"
      >
        <Trash2 size={13} />
      </Button>
      </CardUI>
  );
}


function Column({ id, title, children, projectId, tasks }: { id: Status; title: string; children: React.ReactNode; projectId: string; tasks: ITask[] }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [taskFormData, setTaskFormData] = useState<{ name: string; category: string; priority: string; type: string; dueDate: Date | undefined; }>({
    name: "",
    category: "",
    priority: "",
    type: "",
    dueDate: undefined,
  });
  const formRef = useRef<HTMLDivElement>(null);
  const { projectRefetch } = useProjectById(projectId);
  const { showToast } = useToast();



  const handleTaskFormChange = (field: keyof typeof taskFormData, value: string | Date | undefined) => {
    setTaskFormData(prev => ({ ...prev, [field]: value }));
  };


  const handleAddTask = async (e: React.MouseEvent) => {
    try {
      e.preventDefault();
      console.log(projectId);
      if (!taskFormData.name || !taskFormData.category || !taskFormData.priority || !taskFormData.type) {
        showToast({
          title: "Please fill all fields",
          subTitle: "Please fill all fields",
          variant: "error",
          duration: 2000,
        });
        return;
      }

      const branch = generateBranch(
        taskFormData.type,
        taskFormData.name,
        tasks
      );

      if (!branch) {
        showToast({
          title: "Failed to generate branch",
          subTitle: "Failed to generate branch",
          variant: "error",
          duration: 2000,
        });
        return;
      }

      if (!projectId) {
        showToast({
          title: "Project ID is required",
          subTitle: "Project ID is required",
          variant: "error",
          duration: 2000,
        });
        return;
      }

      if (!id) {
        showToast({
          title: "Status is required",
          subTitle: "Status is required",
          variant: "error",
          duration: 2000,
        });
        return;
      }

      const taskData = {
        ...taskFormData,
        status: id,
        projectId: projectId,
        branch: branch
      };


      const response: ApiResponse<ITask> = await axiosInstance.post('/project/task', taskData)
      if (response.success) {
        showToast({
          title: "Task created successfully",
          subTitle: "Task has been created successfully",
          variant: "success",
          duration: 2000,
        });
        projectRefetch();
        setIsAddingTask(false);
      }
    } catch (error) {
      console.log(error);
      showToast({
        title: "Failed to create task",
        subTitle: "Failed to create task",
        variant: "error",
        duration: 2000,
      });
    }

    setTaskFormData({
      name: "",
      category: "",
      priority: "",
      type: "",
      dueDate: undefined,
    });

  };

  useEffect(() => {
    if (!isAddingTask) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (isDatePickerOpen) return;

      if (
        formRef.current &&
        !formRef.current.contains(event.target as Node)
      ) {
        setIsAddingTask(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAddingTask, isDatePickerOpen]);

  return (
    <section
      ref={setNodeRef}
      className={`flex max-h-120 h-full overflow-y-auto flex-1 shrink-0 basis-56 flex-col gap-2 rounded-xl  px-2 py-2 transition-colors ${isOver ? "bg-primary/10 dark:bg-primary/20" : "bg-card"
        }`}
    >
      <h2 className="text-sm font-semibold text-card-foreground">{title}</h2>
      {children}

      {isAddingTask ? (
        <div ref={formRef} className="border border-border bg-card p-2 w-full rounded-lg cursor-pointer flex flex-col gap-2">
          <Input placeholder="What needs to be done?" className="border-none shadow-none bg-transparent" value={taskFormData.name} onChange={(e) => handleTaskFormChange('name', e.target.value)} required />

          <div className="flex flex-col gap-2">
            <Select value={taskFormData.category} onValueChange={(value) => handleTaskFormChange('category', value as string)}>
              <SelectTrigger className="w-full h-8 text-xs">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent onPointerDown={(e) => e.preventDefault()}>
                <SelectGroup>
                  {["design", "frontend", "backend", "api", "database", "ai_agent", "automation", "integration", "testing", "deployment", "documentation"].map((v) => (
                    <SelectItem key={v} value={v}>{v}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select value={taskFormData.type} onValueChange={(value) => handleTaskFormChange('type', value as string)}>
              <SelectTrigger className="w-full h-8 text-xs">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent onPointerDown={(e) => e.preventDefault()}>
                <SelectGroup>
                  {["feature", "bug", "improvement", "research", "maintenance"].map((v) => (
                    <SelectItem key={v} value={v}>{v}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select value={taskFormData.priority} onValueChange={(value) => handleTaskFormChange('priority', value as string)}>
              <SelectTrigger className="w-full h-8 text-xs">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent onPointerDown={(e) => e.preventDefault()}>
                <SelectGroup>
                  {["lowest", "low", "medium", "high", "highest", "urgent"].map((v) => (
                    <SelectItem key={v} value={v}>{v}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <DatePicker value={taskFormData.dueDate ? new Date(taskFormData.dueDate) : undefined} onChange={(date) => handleTaskFormChange('dueDate', date)} open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen} placeholder="" className="border-none shadow-none bg-transparent " />

            <Button variant="default" size="icon-sm" onClick={handleAddTask} className="bg-primary text-primary-foreground hover:bg-primary/80">
              <Redo2 size={13} className="rotate-180" />
            </Button>
          </div>
        </div>
      ) : (
        <div onClick={() => setIsAddingTask(true)} className="border border-border bg-card/50 p-2 w-full rounded-lg flex items-center justify-center cursor-pointer hover:bg-accent transition-colors">
          <Plus size={13} />
        </div>
      )}
    </section>
  );
}

const Board = ({ tasks }: { tasks: ITask[] }) => {
  const [isLoading, setIsLoading] = useState(false);
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor));
  const params = useParams();
  const projectId = params.id as string;
  const { projectRefetch } = useProjectById(projectId);
  const { showToast } = useToast();


  async function handleDragEnd({ active, over }: DragEndEvent) {
    try {
      if (!over) return;
      setIsLoading(true);
      const status = over.id as Status;

      const response: ApiResponse = await axiosInstance.put(`/project/task/${active.id}/status`, {
        status
      });

      if (response.success) {
        showToast({
          title: "Task status updated successfully",
          subTitle: "The task status has been updated successfully.",
          variant: "success",
          duration: 2000,
        });
        projectRefetch();
      }
    } catch (error) {
      console.error(error);
      showToast({
        title: "Failed to update task status",
        subTitle: "An error occurred while updating the task status.",
        variant: "error",
        duration: 2000,
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleDeleteTask = async (id: string) => {
     try {
       setIsLoading(true);
       const response: ApiResponse = await axiosInstance.delete(`/project/task/${id}`);
       
       if (response.success) {
         showToast({
           title: "Task deleted successfully",
           subTitle: "The task has been deleted successfully.",
           variant: "success",
           duration: 2000,
         });
         projectRefetch();
       }
     } catch (error) {
       console.error(error);
       showToast({
         title: "Failed to delete task",
         subTitle: "An error occurred while deleting the task.",
         variant: "error",
         duration: 2000,
       });
     } finally {
       setIsLoading(false);
     }
  }


  return (
    <main className="max-h-150 h-full bg-background p-6 ">



      <DndContext id="kanban" sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex gap-4  pb-2">
          {COLUMNS.map((col) => {
            const items = tasks.filter((t) => t.status === col.id);
            return (
              <Column key={col.id} id={col.id} projectId={projectId} tasks={items} title={`${col.title} (${items.length})`}>
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : (
                  items.map((task: ITask) => (
                    <Card key={task.id} task={task} onDelete={() => {
                      handleDeleteTask(task.id);
                    }} />
                  ))
                )}
              </Column>
            );
          })}
        </div>

      </DndContext>
    </main>
  )
}

export default Board