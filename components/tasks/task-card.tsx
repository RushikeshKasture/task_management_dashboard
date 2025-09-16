"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppDispatch } from "@/lib/hooks/redux";
import { updateTask, deleteTask } from "@/lib/store/slices/tasksSlice";
import { format } from "date-fns";
import { Edit, Trash2, Calendar } from "lucide-react";
import type { Task } from "@/lib/types";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const dispatch = useAppDispatch();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (newStatus: Task["status"]) => {
    setIsUpdating(true);
    try {
      await dispatch(
        updateTask({ id: task.id, task: { status: newStatus } })
      ).unwrap();
    } catch (error) {
      console.error("Failed to update task status:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    try {
      await dispatch(deleteTask(task.id)).unwrap();
    } catch (error) {
      console.error("Failed to delete task:", error);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-1">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-lg leading-tight">{task.title}</h3>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(task)}
              disabled={isUpdating}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              disabled={isUpdating}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{task.description}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {format(new Date(task.dueDate), "MMM dd, yyyy")}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          {task.status !== "created" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleStatusChange("created")}
              disabled={isUpdating}
            >
              Created
            </Button>
          )}
          {task.status !== "in-progress" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleStatusChange("in-progress")}
              disabled={isUpdating}
            >
              In Progress
            </Button>
          )}
          {task.status !== "completed" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleStatusChange("completed")}
              disabled={isUpdating}
            >
              Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
