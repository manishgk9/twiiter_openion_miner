export function getRelativeTime(dateString) {
  const rtf = new Intl.RelativeTimeFormat("en", {
    numeric: "auto",
    style: "long",
  });

  const date = new Date(dateString);
  const deltaSeconds = Math.round((date.getTime() - Date.now()) / 1000);

  const thresholds = [
    60, // seconds
    3600, // minutes
    86400, // hours
    86400 * 7, // days (1 week)
    86400 * 30, // weeks (~30 days)
    86400 * 365, // months (~365 days)
    Infinity, // years beyond
  ];
  const units = ["second", "minute", "hour", "day", "week", "month", "year"];

  const idx = thresholds.findIndex((t) => Math.abs(deltaSeconds) < t);
  const divisor = idx ? thresholds[idx - 1] : 1;
  const value = Math.floor(deltaSeconds / divisor);
  const unit = units[idx];

  return rtf.format(value, unit);
}
