import fs from "fs";
import { STATUS, Task, TaskStatus } from "./task.js";

const TASK_FILE = "./tasks.json";

function loadTasks(): Task[] {
  if (!fs.existsSync(TASK_FILE)) {
    return [];
  }

  const data = fs.readFileSync(TASK_FILE, "utf-8").trim();
  if (!data) {
    fs.writeFileSync(TASK_FILE, "[]", "utf-8");
    return [];
  }

  return JSON.parse(data) as Task[];
}

function saveTasks(tasks: Task[]) {
  fs.writeFileSync(TASK_FILE, JSON.stringify(tasks, null, 2), "utf-8");
}

export function addTask(name: string, description: string) {
  if (!name) {
    console.error("Please add name");
    return;
  }

  if (!description) {
    console.error("Please add description.");
    return;
  }

  const tasks = loadTasks();

  const isTaskExist = tasks.some((task) => task.name === name);

  if (isTaskExist) {
    console.log(`Task '${name}' is already added.`);
    return;
  }

  const newTask: Task = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    name,
    description,
    status: "todo",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  tasks.push(newTask);

  saveTasks(tasks);
  console.log(`Task added successfully`);
  console.log({ name: newTask.name, description: newTask.description });
}

export function deleteTask(id?: number, name?: string) {
  if (!id && !name) {
    console.log("Please provide id or name.");
    return;
  }

  const tasks = loadTasks();

  const tasksToBeDeletedIndex = tasks.findIndex(
    (task) => task.id === +(id ?? 0) || task.name === name,
  );

  if (tasksToBeDeletedIndex === -1) {
    console.log("Task not found");
    return;
  }

  tasks.splice(tasksToBeDeletedIndex, 1);
  saveTasks(tasks);

  console.log("Task deleted successfully.");
}

export function updateTask(
  task: Pick<Task, "name"> & Partial<Pick<Task, "description" | "status">>,
) {
  if (!task.name) {
    console.log("Please provide name.");
    return;
  }

  if (!task.description && !task.status) {
    console.log("Please provide description or status");
    return;
  }

  if (task.status && !STATUS.includes(task.status)) {
    console.log(
      `Status '${task.status}' is invalid. Available status option: todo, in-progress, done.`,
    );
    return;
  }

  const tasks = loadTasks();

  const index = tasks.findIndex((item) => item.name === task.name);

  if (task.description) {
    tasks[index].description = task.description;
  }

  if (task.status) {
    tasks[index].status = task.status;
  }

  saveTasks(tasks);

  console.log("Successfully updated task.");
  console.log(tasks[index]);
}

export function displayTasks(name?: string) {
  const tasks = loadTasks();

  if (!name) {
    console.log(tasks);
    return;
  }

  const task = tasks.find((task) => task.name === name);

  console.log(task ? task : `Task '${name}' does not exist.`);
}
