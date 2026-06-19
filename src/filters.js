import { normalizeTask } from "./task-model.js";

export function filterTasksByOwner(tasks, owner) {
  return tasks
    .map(normalizeTask)
    .filter((task) => task.owner === owner);
}

export function groupTasksByStatus(tasks) {
  return tasks
    .map(normalizeTask)
    .reduce((groups, task) => {
      const bucket = groups[task.status] ?? [];
      bucket.push(task);
      groups[task.status] = bucket;
      return groups;
    }, {});
}
