/**
 * Computes real-time cafe open/closed status in Indian Standard Time (Asia/Kolkata).
 * Cafe Hours: Daily 8:00 AM (08:00) – 10:00 PM (22:00) IST.
 */
export function getCafeOpenStatus(now = new Date()) {
  const istString = now.toLocaleString('en-US', {
    timeZone: 'Asia/Kolkata',
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
  });

  const [hourStr, minuteStr] = istString.split(':');
  const hour = Number(hourStr) === 24 ? 0 : Number(hourStr);
  const minute = Number(minuteStr);
  const totalMinutes = hour * 60 + minute;

  const openMinutes = 8 * 60; // 8:00 AM
  const closeMinutes = 22 * 60; // 10:00 PM

  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;
  const closingSoon = isOpen && closeMinutes - totalMinutes <= 45;

  const formattedIstTime = now.toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  if (closingSoon) {
    const minsLeft = closeMinutes - totalMinutes;
    return {
      isOpen: true,
      closingSoon: true,
      label: `Closing in ${minsLeft}m · Closes 10:00 PM`,
      shortLabel: `Closes in ${minsLeft}m`,
      istTime: formattedIstTime,
    };
  }

  if (isOpen) {
    return {
      isOpen: true,
      closingSoon: false,
      label: 'Open Now · 8:00 AM – 10:00 PM',
      shortLabel: 'Open Now',
      istTime: formattedIstTime,
    };
  }

  const nextDayLabel = totalMinutes < openMinutes ? 'Opens Today at 8:00 AM' : 'Opens Tomorrow at 8:00 AM';
  return {
    isOpen: false,
    closingSoon: false,
    label: `Closed · ${nextDayLabel}`,
    shortLabel: nextDayLabel,
    istTime: formattedIstTime,
  };
}
