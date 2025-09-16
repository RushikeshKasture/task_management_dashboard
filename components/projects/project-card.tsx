"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { deleteProject } from "@/lib/store/slices/projectsSlice";
import { format } from "date-fns";
import {
  Edit,
  Trash2,
  Calendar,
  FolderOpen,
  CheckCircle2,
  CircleDot,
} from "lucide-react";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
}

export function ProjectCard({ project, onEdit }: ProjectCardProps) {
  const dispatch = useAppDispatch();
  const { tasks } = useAppSelector((state) => state.tasks);
  const [isDeleting, setIsDeleting] = useState(false);

  const projectTasks = tasks.filter(
    (task) => String(task.projectId) === String(project.id)
  );
  const completedTasks = projectTasks.filter(
    (task) => task.status === "completed"
  );
  const inProgressTasks = projectTasks.filter(
    (task) => task.status === "in-progress"
  );

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await dispatch(deleteProject(project.id)).unwrap();
    } catch (error) {
      console.error("Failed to delete project:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" />
              <h3 className="font-semibold text-lg leading-tight">
                {project.name}
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              {project.description}
            </p>
          </div>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(project)}
              disabled={isDeleting}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center space-x-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Created {format(new Date(project.createdAt), "MMM dd, yyyy")}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-muted rounded-lg p-2">
            <p className="text-lg font-bold">{projectTasks.length}</p>
            <p className="text-xs text-muted-foreground">Total Tasks</p>
          </div>
          <div className="bg-yellow-100 dark:bg-yellow-900 rounded-lg p-2">
            <p className="text-lg font-bold text-yellow-800 dark:text-yellow-300">
              {inProgressTasks.length}
            </p>
            <p className="text-xs text-yellow-600 dark:text-yellow-400">
              Inprogress
            </p>
          </div>
          <div className="bg-green-100 dark:bg-green-900 rounded-lg p-2">
            <p className="text-lg font-bold text-green-800 dark:text-green-300">
              {completedTasks.length}
            </p>
            <p className="text-xs text-green-600 dark:text-green-400">
              Completed
            </p>
          </div>
        </div>
        {projectTasks.length > 0 ? (
          <ul className="space-y-2">
            {projectTasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center justify-between rounded-md border p-2 text-sm"
              >
                <div className="flex items-center space-x-2">
                  {task.status === "completed" ? (
                    <span className="bg-green-400 rounded-full px-1 py-1" />
                  ) : task.status === "in-progress" ? (
                    <span className="bg-yellow-300 rounded-full px-1 py-1" />
                  ) : (
                    <span className="bg-muted-foreground rounded-full px-1 py-1" />
                  )}
                  <span>{task.title}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  Due {format(new Date(task.dueDate), "MMM dd")}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground italic">
            No tasks for this project
          </p>
        )}
      </CardContent>
    </Card>
  );
}
