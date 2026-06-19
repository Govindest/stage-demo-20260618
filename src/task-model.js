export function normalizeTask(task) {
  return {
    title: task.title,
    status: task.status ?? "todo",
    owner: task.owner ?? "unassigned",
    tags: task.tags ?? [],
  };
}

export function statusLabel(status) {
  if (status === "done") return "done";
  if (status === "doing") return "in progress";
  return "to do";
}
