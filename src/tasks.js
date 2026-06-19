export function formatTask(task) {
  return `- ${task.title}`;
}

export function listTasks(tasks) {
  return tasks.map(formatTask).join("\n");
}
