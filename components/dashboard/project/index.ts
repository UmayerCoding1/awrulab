import { ProjectHeader } from './project-header'
import ProjectClient from './project-client'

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

export {
    ProjectHeader,
    ProjectClient,
}
