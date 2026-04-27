export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function formatDateToMinute(dateString: string): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

export function getTimeAgo(isoTime: string): string {
  const input = new Date(isoTime).getTime();
  const now = Date.now();

  let diff = now - input;

  // 未來時間

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const month = 30 * day; // 以 30 天估算
  const year = 365 * day; // 以 365 天估算

  if (diff < minute) return "剛剛";

  if (diff < hour) {
    return `${Math.floor(diff / minute)} 分鐘前`;
  }

  if (diff < day) {
    return `${Math.floor(diff / hour)} 小時前`;
  }

  if (diff < month) {
    return `${Math.floor(diff / day)} 天前`;
  }

  if (diff < year) {
    return `${Math.floor(diff / month)} 個月前`;
  }

  return `${Math.floor(diff / year)} 年前`;
}
