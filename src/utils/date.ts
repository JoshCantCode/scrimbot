export function formatDate(date: Date) {

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = date.getHours();

  return `${day}/${month}/${year} @ ${hour}:00 `
}

export function oneDayFromNow() {
  const now = new Date();
  now.setDate(now.getDate() + 24 * 60);
  return now
}
