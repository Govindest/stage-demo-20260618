import { normalizeTask, statusLabel } from "./task-model.js";

function statusPrefix(status) {
  if (status === "done") return "[x]";
  if (status === "doing") return "[~]";
  return "[ ]";
}

export function formatTask(task) {
  const normalizedTask = normalizeTask(task);
  return `${statusPrefix(normalizedTask.status)} ${normalizedTask.title} (${statusLabel(normalizedTask.status)})`;
}

export function listTasks(tasks) {
  return tasks.map(formatTask).join("\n");
}
