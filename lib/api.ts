import axios from "axios";
import type { User, Project, Task } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (email: string, password: string): Promise<User> => {
    const response = await api.get(
      `/users?email=${email}&password=${password}`
    );
    const user = response.data[0];
    if (!user) {
      throw new Error("Invalid credentials");
    }
    return user;
  },
};

// Projects API
export const projectsAPI = {
  getAll: async (): Promise<Project[]> => {
    const response = await api.get("/projects");
    return response.data;
  },

  create: async (
    project: Omit<Project, "id" | "createdAt">
  ): Promise<Project> => {
    const newProject = {
      ...project,
      createdAt: new Date().toISOString(),
    };
    const response = await api.post("/projects", newProject);
    return response.data;
  },

  update: async (id: number, project: Partial<Project>): Promise<Project> => {
    const response = await api.patch(`/projects/${id}`, project);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/projects/${id}`);
  },
};

// Tasks API
export const tasksAPI = {
  getAll: async (filters?: any): Promise<Task[]> => {
    let url = "/tasks";
    const params = new URLSearchParams();

    if (filters) {
      Object.keys(filters).forEach((key) => {
        if (filters[key]) {
          params.append(key, filters[key]);
        }
      });
    }

    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    const response = await api.get(url);
    return response.data;
  },

  create: async (
    task: Omit<Task, "id" | "createdAt" | "updatedAt">
  ): Promise<Task> => {
    const newTask = {
      ...task,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const response = await api.post("/tasks", newTask);
    return response.data;
  },

  update: async (id: number, task: Partial<Task>): Promise<Task> => {
    const updatedTask = {
      ...task,
      updatedAt: new Date().toISOString(),
    };
    const response = await api.patch(`/tasks/${id}`, updatedTask);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },
};
