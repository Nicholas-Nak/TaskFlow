// Returns a local date in the format YYYY-MM-DD, shifted by `offset` days from today.
// dateFromToday(0)  -> today
// dateFromToday(-1) -> yesterday
// dateFromToday(1)  -> tomorrow
export function dateFromToday(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}