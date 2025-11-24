export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  name: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export const STATUS: TaskStatus[] = ["todo", "in-progress", "done"];
