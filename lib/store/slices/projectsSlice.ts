import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { projectsAPI } from "../../api";
import type { Project } from "../../types";

interface ProjectsState {
  projects: Project[];
  loading: boolean;
  error: string | null;
}

export const fetchProjects = createAsyncThunk("projects/fetchAll", async () => {
  return await projectsAPI.getAll();
});

export const createProject = createAsyncThunk(
  "projects/create",
  async (project: Omit<Project, "id" | "createdAt">) => {
    return await projectsAPI.create(project);
  }
);

export const updateProject = createAsyncThunk(
  "projects/update",
  async ({ id, project }: { id: number; project: Partial<Project> }) => {
    return await projectsAPI.update(id, project);
  }
);

export const deleteProject = createAsyncThunk(
  "projects/delete",
  async (id: number) => {
    await projectsAPI.delete(id);
    return id;
  }
);

const initialState: ProjectsState = {
  projects: [],
  loading: false,
  error: null,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch projects
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        fetchProjects.fulfilled,
        (state, action: PayloadAction<Project[]>) => {
          state.loading = false;
          state.projects = action.payload;
          state.error = null;
        }
      )
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch projects";
      })
      // Create project
      .addCase(
        createProject.fulfilled,
        (state, action: PayloadAction<Project>) => {
          state.projects.push(action.payload);
        }
      )
      // Update project
      .addCase(
        updateProject.fulfilled,
        (state, action: PayloadAction<Project>) => {
          const index = state.projects.findIndex(
            (p) => p.id === action.payload.id
          );
          if (index !== -1) {
            state.projects[index] = action.payload;
          }
        }
      )
      // Delete project
      .addCase(
        deleteProject.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.projects = state.projects.filter(
            (p) => p.id !== action.payload
          );
        }
      );
  },
});

export default projectsSlice.reducer;
