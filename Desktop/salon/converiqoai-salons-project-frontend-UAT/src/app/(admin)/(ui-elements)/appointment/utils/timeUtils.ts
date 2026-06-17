// Utility functions for time conversion and formatting

const IST_TIME_ZONE = 'Asia/Kolkata';

const parseUtcLikeDate = (value: string): Date | null => {
  if (!value) return null;

  try {
    const normalized = /(?:Z|[+-]\d{2}:\d{2})$/.test(value) ? value : `${value}Z`;
    const parsed = new Date(normalized);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed;
  } catch (error) {
    console.error('Error parsing UTC datetime:', error);
    return null;
  }
};

/**
 * Convert UTC datetime string to IST (Indian Standard Time)
 * @param utcString - UTC datetime string (e.g., "2025-12-01T14:00:00")
 * @returns IST datetime string
 */
export const convertUTCToIST = (utcString: string): string => {
  if (!utcString) return '';

  try {
    const utcDate = parseUtcLikeDate(utcString);
    if (!utcDate) return utcString;
    return utcDate.toLocaleString('sv-SE', {
      timeZone: IST_TIME_ZONE,
      hour12: false,
    }).replace(' ', 'T');
  } catch (error) {
    console.error('Error converting UTC to IST:', error);
    return utcString;
  }
};

/**
 * Format datetime string to 12-hour format with AM/PM
 * @param datetimeString - Datetime string (e.g., "2025-12-01T14:00:00")
 * @returns Formatted string (e.g., "Dec 1, 2025 2:00 PM")
 */
export const formatTo12Hour = (datetimeString: string): string => {
  if (!datetimeString) return '';

  try {
    const date = parseUtcLikeDate(datetimeString) || new Date(datetimeString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: IST_TIME_ZONE,
    });
  } catch (error) {
    console.error('Error formatting to 12-hour:', error);
    return datetimeString;
  }
};

/**
 * Convert UTC to IST and format in 12-hour format
 * @param utcString - UTC datetime string
 * @returns IST datetime in 12-hour format
 */
export const convertUTCToIST12Hour = (utcString: string): string => {
  if (!utcString) return '';

  // Handle plain HH:MM time strings (e.g., "11:00", "09:30")
  const plainTimeMatch = utcString.match(/^(\d{1,2}):(\d{2})$/);
  if (plainTimeMatch) {
    const hours = parseInt(plainTimeMatch[1]);
    const minutes = plainTimeMatch[2];
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return `${displayHour}:${minutes} ${period}`;
  }

  const utcDate = parseUtcLikeDate(utcString);
  if (!utcDate) return utcString;

  return utcDate.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: IST_TIME_ZONE,
  });
};

export const formatUTCToISTTimeOnly = (utcString: string): string => {
  if (!utcString) return '';

  const utcDate = parseUtcLikeDate(utcString);
  if (!utcDate) return utcString;

  return utcDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: IST_TIME_ZONE,
  });
};

export const formatUTCToISTDateKey = (utcString: string): string => {
  if (!utcString) return '';

  const utcDate = parseUtcLikeDate(utcString);
  if (!utcDate) return utcString.split('T')[0] || utcString;

  return utcDate.toLocaleDateString('sv-SE', {
    timeZone: IST_TIME_ZONE,
  });
};

/**
 * Format time only in 12-hour format
 * @param timeString - Time string (e.g., "14:00" or "2025-12-01T14:00:00")
 * @returns Time in 12-hour format (e.g., "2:00 PM")
 */
export const formatTime12Hour = (timeString: string): string => {
  if (!timeString) return '';

  try {
    // If it's just time (HH:MM), create a date with today's date
    let date: Date;
    if (timeString.includes('T')) {
      date = new Date(timeString);
    } else {
      // Assume it's HH:MM format
      const today = new Date();
      const [hours, minutes] = timeString.split(':').map(Number);
      date = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours, minutes);
    }

    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  } catch (error) {
    console.error('Error formatting time to 12-hour:', error);
    return timeString;
  }
};

/**
 * Convert IST datetime to UTC for API calls
 * @param istString - IST datetime string
 * @returns UTC datetime string
 */
export const convertISTToUTC = (istString: string): string => {
  if (!istString) return '';

  try {
    const istDate = new Date(istString);
    // Convert IST to UTC by subtracting 5:30
    const utcDate = new Date(istDate.getTime() - (5.5 * 60 * 60 * 1000));
    return utcDate.toISOString();
  } catch (error) {
    console.error('Error converting IST to UTC:', error);
    return istString;
  }
};
