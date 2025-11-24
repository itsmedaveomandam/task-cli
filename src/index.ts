#!/usr/bin/env node

import {
  addTask,
  deleteTask,
  displayTasks,
  updateTask,
} from "./taskManager.js";
import { parseFlags } from "./utils.js";
import { TaskStatus } from "./task.js";

type Command = "add" | "delete" | "update" | "display";

const [, , command, ...args] = process.argv;
const _command = command as unknown as Command;

switch (_command) {
  case "add": {
    const flags = parseFlags<{ name: string; description: string }>(args);

    if (!flags.name || !flags.description) {
      console.log("Usage: task-cli add --name=NAME --description=DESCRIPTION");
      break;
    }

    addTask(flags.name, flags.description);
    break;
  }

  case "delete": {
    const flags = parseFlags<{ id?: number; name?: string }>(args);

    if (!flags.id && !flags.name) {
      console.log("Usage: task-cli delete (--id=ID | --name=NAME)");

      break;
    }

    deleteTask(flags.id, flags.name);
    break;
  }

  case "update": {
    const flags = parseFlags<{
      name: string;
      description?: string;
      status?: TaskStatus;
    }>(args);

    if (!flags.name && (!flags.description || !flags.status)) {
      console.log(
        "Usage: task-cli update --name=NAME [--description=DESCRIPTION] [--status=STATUS]",
      );

      break;
    }

    updateTask(flags);
    break;
  }

  case "display": {
    const flags = parseFlags<{ name?: string }>(args);

    displayTasks(flags.name);
    break;
  }

  default: {
    console.log(`Unknown command: ${command}`);
  }
}
