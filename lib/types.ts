export interface User {
  id: number;
  email: string;
  name: string;
  token?: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  userId: number;
  createdAt: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "created" | "in-progress" | "completed";
  dueDate: string;
  projectId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface TaskFilters {
  status?: string;
  projectId?: number;
  search?: string;
  dueDateFrom?: string;
  dueDateTo?: string;
}
