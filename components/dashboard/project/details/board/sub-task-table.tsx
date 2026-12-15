'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ISubTask } from "../..";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import axiosInstance, { ApiResponse } from "@/lib/axios";


interface TaskTableProps {
  tasks: ISubTask[];
  setSubTasks: React.Dispatch<React.SetStateAction<ISubTask[]>>;
}

const formatDate = (date: string | null) => {
  if (!date) return "N/A";

  return new Date(date).toISOString().split('T')[0];
};

const priorityVariant = {
  low: "secondary",
  medium: "outline",
  high: "destructive",
} as const;

const statusVariant = {
  todo: "secondary",
  in_progress: "default",
  done: "outline",
} as const;

const SubTaskTable = ({ tasks, setSubTasks }: TaskTableProps) => {
  const taskId = tasks[0];
  const handleDeleteSubTask = async (id: string, taskId: string) => {
    try {
      const response: ApiResponse = await axiosInstance.delete(`/project/task/${taskId}/subtask/${id}`);
      if (response.success) {
        setSubTasks((prev) => {
          const updated = prev.filter((task) => task.id !== id);
          return updated;
        });
      }
      console.log(response);
    } catch (error) {
      console.error('Error deleting sub-task:', error);
    }
  };

  console.log(taskId);
  return (
    <div className="rounded-md border max-h-[calc(100vh-300px)] overflow-y-scroll z-50">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell className="font-medium">
                  {task.name}
                </TableCell>

                <TableCell>
                  <Badge variant={priorityVariant[task.priority]}>
                    {task.priority}
                  </Badge>
                </TableCell>

                <TableCell>
                  <Badge variant={statusVariant[task.status]}>
                    {task.status.replace("_", " ")}
                  </Badge>
                </TableCell>

                <TableCell>
                  {formatDate(task.dueDate)}
                </TableCell>

                <TableCell>
                  {formatDate(task.createdAt)}
                </TableCell>

                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      //   onClick={() => onEdit(task)}
                      title="Edit task"
                    >
                      <Pencil size={16} />
                    </Button>

                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      onClick={() => handleDeleteSubTask(task.id, task.parentId as string)}
                      title="Delete task"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={5} className="h-24 text-center">
                No tasks found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default SubTaskTable
