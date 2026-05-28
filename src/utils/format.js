export const formatDate = (date) => {
  if (!date) return "—"
  const d = new Date(date)
  if (isNaN(d.getTime())) return "—"
  return d.toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  })
}

export const formatDateTime = (date) => {
  if (!date) return "—"
  const d = new Date(date)
  if (isNaN(d.getTime())) return "—"
  return d.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })
}

export const toDateInputValue = (date) => {
  if (!date) return ""
  const d = new Date(date)
  if (isNaN(d.getTime())) return ""
  return d.toISOString().split("T")[0]
}

export const isOverdue = (dueDate, completed) => {
  if (!dueDate || completed) return false
  return new Date(dueDate) < new Date()
}

export const getCreatorName = (task) => {
  const creator = task?.createdBy || task?.userId
  if (!creator) return "Inconnu"
  if (typeof creator === "string") return "Inconnu"
  return creator.username || "Inconnu"
}

export const getCreatorId = (task) => {
  const creator = task?.createdBy || task?.userId
  if (!creator) return null
  if (typeof creator === "string") return creator
  return creator._id || creator.id || null
}
