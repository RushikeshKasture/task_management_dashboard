"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { TaskCard } from "@/components/tasks/task-card";
import { TaskForm } from "@/components/tasks/task-form";
import { TaskFiltersComponent } from "@/components/tasks/task-filters";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { fetchTasks } from "@/lib/store/slices/tasksSlice";
import { fetchProjects } from "@/lib/store/slices/projectsSlice";
import { Plus, Loader2 } from "lucide-react";
import type { Task, TaskFilters } from "@/lib/types";

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { tasks, loading } = useAppSelector((state) => state.tasks);
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filters, setFilters] = useState<TaskFilters>({});

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchTasks(filters));
  }, [dispatch, filters]);

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsTaskFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsTaskFormOpen(true);
  };

  const handleCloseTaskForm = () => {
    setIsTaskFormOpen(false);
    setEditingTask(null);
  };

  const filteredTasks = tasks.filter((task) => {
    if (
      filters.search &&
      !task.title.toLowerCase().includes(filters.search.toLowerCase()) &&
      !task.description.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false;
    }
    if (filters.status && task.status !== filters.status) {
      return false;
    }
    if (
      filters.projectId &&
      String(task.projectId) !== String(filters.projectId)
    ) {
      return false;
    }

    if (filters.dueDateFrom) {
      const taskDate = new Date(task.dueDate);
      const filterDate = new Date(filters.dueDateFrom);

      const taskDay = taskDate.toISOString().split("T")[0];
      const filterDay = filterDate.toISOString().split("T")[0];

      if (taskDay !== filterDay) {
        return false;
      }
    }

    return true;
  });

  const tasksByStatus = {
    created: filteredTasks.filter((task) => task.status === "created"),
    "in-progress": filteredTasks.filter(
      (task) => task.status === "in-progress"
    ),
    completed: filteredTasks.filter((task) => task.status === "completed"),
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Task Dashboard</h1>
            <p className="text-muted-foreground">
              Manage your tasks and track progress across projects
            </p>
          </div>
          <Button onClick={handleCreateTask}>
            <Plus className="h-4 w-4 mr-2" />
            New Task
          </Button>
        </div>
        <TaskFiltersComponent filters={filters} onFiltersChange={setFilters} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card p-4 rounded-lg border">
            <h3 className="font-semibold text-blue-600">Created</h3>
          </div>
          <div className="bg-card p-4 rounded-lg border">
            <h3 className="font-semibold text-yellow-600">In Progress</h3>
          </div>
          <div className="bg-card p-4 rounded-lg border">
            <h3 className="font-semibold text-green-600">Completed</h3>
          </div>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(tasksByStatus).map(([status, tasks]) => (
              <div key={status} className="space-y-4">
                {tasks.length === 0 ? (
                  <p className="text-muted-foreground text-sm">
                    No {status} tasks
                  </p>
                ) : (
                  tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={handleEditTask}
                    />
                  ))
                )}
              </div>
            ))}
          </div>
        )}

        <TaskForm
          isOpen={isTaskFormOpen}
          onClose={handleCloseTaskForm}
          task={editingTask}
        />
      </div>
    </DashboardLayout>
  );
}
