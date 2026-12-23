// Coaches run on Ghana time, which is UTC all year round, so the UTC calendar
// date is always the local service date.
export const todayStr = () => new Date().toISOString().slice(0, 10);

export const tomorrowStr = () => new Date(Date.now() + 86400000).toISOString().slice(0, 10);

export const isValidDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

export const hasDeparted = (date, time) => Date.parse(`${date}T${time}:00Z`) <= Date.now();
