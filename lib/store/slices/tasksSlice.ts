import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { tasksAPI } from "../../api";
import type { Task, TaskFilters } from "../../types";

interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filters: TaskFilters;
}

export const fetchTasks = createAsyncThunk(
  "tasks/fetchAll",
  async (filters?: TaskFilters) => {
    return await tasksAPI.getAll(filters);
  }
);

export const createTask = createAsyncThunk(
  "tasks/create",
  async (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
    return await tasksAPI.create(task);
  }
);

export const updateTask = createAsyncThunk(
  "tasks/update",
  async ({ id, task }: { id: number; task: Partial<Task> }) => {
    return await tasksAPI.update(id, task);
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id: number) => {
    await tasksAPI.delete(id);
    return id;
  }
);

const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
  filters: {},
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<TaskFilters>) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.loading = false;
        state.tasks = action.payload;
        state.error = null;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch tasks";
      })
      // Create task
      .addCase(createTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.tasks.push(action.payload);
      })
      // Update task
      .addCase(updateTask.fulfilled, (state, action: PayloadAction<Task>) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      // Delete task
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<number>) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      });
  },
});

export const { setFilters, clearFilters } = tasksSlice.actions;
export default tasksSlice.reducer;
