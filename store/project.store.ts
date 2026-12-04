import { create } from 'zustand';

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

export interface ITask {
    id: string;
    name: string;
    description: string;
    dueDate: Date;
    cover: string | null;
    branch: string;
    projectId: string;
    parentId: string | null;
    status: string;
    priority: ProjectPriority;
    type: string;
    category: string;
    createdAt: Date;
    updatedAt: Date;
    subtasks: ITask[];
}

export interface IStatistics {
    totalTasks: number;
    completedTasks: number;
    highPriorityTasks: number;
    dueSoon: number;
}

export interface IChartData {
    totalTodoTask: number;
    totalInProgressTask: number;
    totalInReviewTask: number;
    totalDoneTask: number;
}

export interface IActivity {
    id: string;
    title: string;
    description: string;
    entity: string;
    action: string;
    entityId: string;
    projectId: string;
    createdAt: string;
}

export interface IProjectSummary {
    statistics: IStatistics;
    chartData: IChartData;
    activitys: IActivity[];
}

interface ProjectStore {
    project: IProject | null;
    tasks: ITask[];
    summary: IProjectSummary | null;
    setProject: (project: IProject | null) => void;
    setTasks: (tasks: ITask[]) => void;
    setSummary: (summary: IProjectSummary | null) => void;
    clear: () => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
    project: null,
    tasks: [],
    summary: null,
    setProject: (project) => set({ project }),
    setTasks: (tasks) => set({ tasks }),
    setSummary: (summary) => set({ summary }),
    clear: () => set({ project: null, tasks: [], summary: null }),
}));
