/**
 * Convert ISO datetime to readable format
 * @param {string | Date | null | undefined} date - ISO date string or Date object
 * @param {string} locale - Locale for formatting (default: 'id-ID')
 * @returns {string} Formatted datetime string
 */
export function formatDateTime(
  date: string | Date | null | undefined,
  locale: string = "id-ID"
): string {
  if (!date) return "-";

  const dateObj = new Date(date);

  if (isNaN(dateObj.getTime())) return "-";

  return dateObj.toLocaleString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Convert ISO date to readable date only
 * @param {string | Date | null | undefined} date - ISO date string or Date object
 * @param {string} locale - Locale for formatting (default: 'id-ID')
 * @returns {string} Formatted date string
 */
export function formatDate(
  date: string | Date | null | undefined,
  locale: string = "id-ID"
): string {
  if (!date) return "-";

  const dateObj = new Date(date);

  if (isNaN(dateObj.getTime())) return "-";

  return dateObj.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Convert ISO date to short format
 * @param {string | Date | null | undefined} date - ISO date string or Date object
 * @returns {string} Formatted date string (DD/MM/YYYY)
 */
export function formatDateShort(
  date: string | Date | null | undefined
): string {
  if (!date) return "-";

  const dateObj = new Date(date);

  if (isNaN(dateObj.getTime())) return "-";

  const day = String(dateObj.getDate()).padStart(2, "0");
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const year = dateObj.getFullYear();

  return `${day}/${month}/${year}`;
}

/**
 * Get relative time (e.g., "2 hours ago", "3 days ago")
 * @param {string | Date | null | undefined} date - ISO date string or Date object
 * @param {string} locale - Locale for formatting (default: 'id-ID')
 * @returns {string} Relative time string
 */
export function formatRelativeTime(
  date: string | Date | null | undefined,
  locale: string = "id-ID"
): string {
  if (!date) return "-";

  const dateObj = new Date(date);

  if (isNaN(dateObj.getTime())) return "-";

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

  interface TimeUnit {
    name: string;
    seconds: number;
  }

  const units: TimeUnit[] = [
    { name: "tahun", seconds: 31536000 },
    { name: "bulan", seconds: 2592000 },
    { name: "minggu", seconds: 604800 },
    { name: "hari", seconds: 86400 },
    { name: "jam", seconds: 3600 },
    { name: "menit", seconds: 60 },
    { name: "detik", seconds: 1 },
  ];

  for (const unit of units) {
    const interval = Math.floor(diffInSeconds / unit.seconds);
    if (interval >= 1) {
      return `${interval} ${unit.name} yang lalu`;
    }
  }

  return "Baru saja";
}

/**
 * Convert ISO date to time only
 * @param {string | Date | null | undefined} date - ISO date string or Date object
 * @returns {string} Formatted time string (HH:MM)
 */
export function formatTime(date: string | Date | null | undefined): string {
  if (!date) return "-";

  const dateObj = new Date(date);

  if (isNaN(dateObj.getTime())) return "-";

  const hours = String(dateObj.getHours()).padStart(2, "0");
  const minutes = String(dateObj.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
}

/**
 * Check if date is today
 * @param {string | Date | null | undefined} date - ISO date string or Date object
 * @returns {boolean} True if date is today
 */
export function isToday(date: string | Date | null | undefined): boolean {
  if (!date) return false;

  const dateObj = new Date(date);
  const today = new Date();

  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
}

/**
 * Format date with custom pattern
 * @param {string | Date | null | undefined} date - ISO date string or Date object
 * @param {string} pattern - Pattern (YYYY-MM-DD, DD-MM-YYYY, etc)
 * @returns {string} Formatted date string
 */
export function formatCustom(
  date: string | Date | null | undefined,
  pattern: string = "YYYY-MM-DD"
): string {
  if (!date) return "-";

  const dateObj = new Date(date);

  if (isNaN(dateObj.getTime())) return "-";

  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  const hours = String(dateObj.getHours()).padStart(2, "0");
  const minutes = String(dateObj.getMinutes()).padStart(2, "0");
  const seconds = String(dateObj.getSeconds()).padStart(2, "0");

  return pattern
    .replace("YYYY", String(year))
    .replace("MM", month)
    .replace("DD", day)
    .replace("HH", hours)
    .replace("mm", minutes)
    .replace("ss", seconds);
}
