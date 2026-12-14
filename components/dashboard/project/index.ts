import { ProjectHeader } from './project-header'
import ProjectClient from './project-client'
import { ITask } from '@/store/project.store';

export enum ProjectCategory {
    web = 'web',
    agent = 'agent',
    automation = 'automation'
}

export enum ProjectStatus {
    active = 'active',
    inactive = 'inactive'
}

export enum ProjectPriority {
    lowest = 'lowest',
    low = 'low',
    medium = 'medium',
    high = 'high',
    highest = 'highest',
    urgent = 'urgent'
}

export interface IProject {
    id: string;
    name: string;
    description: string | null;
    thumbnail: string | null;
    category: ProjectCategory;
    startDate: Date;
    endDate: Date;
    priority: ProjectPriority;
    status: ProjectStatus;
    totalTasks: number;
    completedTasks: number;
    isOverdue: boolean;
    isPinned: boolean;
    clientId: string;
    client: {
        id: string;
        name: string;
        email: string;
        avatar: string;
    }
    createdAt: Date;
    updatedAt: Date;
}


export interface ISubTask {
  id: string;
  name: string;
  description: string | null;
  dueDate: string | null;
  cover: string | null;
  branch: string | null;
  projectId: string;
  parentId: string | null;
  status: "todo" | "in_progress" | "done";
  priority: "low" | "medium" | "high";
  type: string | null;
  category: string | null;
  createdAt: string;
  updatedAt: string;
}

const generateBranch = (type: string, name: string, tasks: ITask[]) => {
    const typePrefix = type.charAt(0).toUpperCase();

    const namePrefix = name
        .replace(/[^a-zA-Z0-9\s]/g, "")
        .trim()
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase())
        .join("");

    const taskCount = tasks.filter(
        task => task.type === type
    ).length;

    return `${typePrefix}${namePrefix}-${taskCount + 1}`;
};
export {
    ProjectHeader,
    ProjectClient,
    generateBranch
}
