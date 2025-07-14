import { TimetableResultData } from "@/hooks/graphql/queries/admin/academics/timetable/useAdminTimetable";
import { TeacherAttendanceStudentSummary } from "@/hooks/graphql/queries/teacher/useClassAttendanceSummary";
import { Term } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import { clsx, type ClassValue } from "clsx";
import { deleteCookie, setCookie } from "cookies-next";
import { differenceInCalendarWeeks, differenceInDays, format, isToday, isTomorrow } from "date-fns";
import moment from "moment";
import { twMerge } from "tailwind-merge";
import client from "./apollo-client";
import { ACCESS_TOKEN_KEYWORD, EXCELMIND_USER, ORG_ID, REFRESH_TOKEN_KEYWORD, USERTYPE_TOKEN_KEYWORD } from "./constant";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface UserData {
  [key: string]: string | undefined;
  email?: string;
}

export function userCookieSetter({
  accessToken,
  refreshToken,
  user,
  user_type,
  tenantId,
}: {
  accessToken: string;
  refreshToken?: string;
  user?: UserData;
  user_type: string;
  tenantId: string;
}) {
  setCookie(EXCELMIND_USER, user);
  setCookie(USERTYPE_TOKEN_KEYWORD, user_type);
  setCookie(ACCESS_TOKEN_KEYWORD, accessToken);
  if (refreshToken) {
    setCookie(REFRESH_TOKEN_KEYWORD, refreshToken);
  }
  setCookie(ORG_ID, tenantId);
}

export function moneyFormatter(val: string | number): string {
  if (!val) return "";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 2,
  }).format(Number(val));
}

export const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
};

export function logoutUser() {
  // Fire and forget the refresh token revocation - don't wait for it
  import("./auth-utils").then(({ revokeRefreshToken }) => {
    revokeRefreshToken(client).catch((error) => {
      console.warn("Failed to revoke refresh token during logout:", error);
    });
  });

  deleteCookie(EXCELMIND_USER);
  deleteCookie(ACCESS_TOKEN_KEYWORD);
  deleteCookie(REFRESH_TOKEN_KEYWORD);
  deleteCookie(ORG_ID);
  client.clearStore();
  // deleteCookie(USERTYPE_TOKEN_KEYWORD);
}

export function formatFileSize(size: number): string {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
  if (size < 1024 * 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  return `${(size / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function formatFileType(fileType: string) {
  if (!fileType) return "Unknown";
  switch (fileType) {
    case "application/pdf":
      return "PDF";
    case "application/msword":
      return "DOC";
    case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
      return "DOCX";
    case "application/vnd.openxmlformats-officedocument.presentationml.presentation":
      return "PPTX";
    default: {
      const parts = fileType.split("/");
      if (parts.length < 2) return "Unknown";
      return parts[1].toUpperCase();
    }
  }
}

export function formatRelativeDate(
  date: Date,
  options: {
    fullDateFormat?: string;
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  } = {},
): string {
  const {
    fullDateFormat = "MMMM d, yyyy",
    weekStartsOn = 1, // Monday as default start of week
  } = options;

  const today = new Date();

  // Check if it's today
  if (isToday(date)) {
    return "Today";
  }

  // Check if it's tomorrow
  if (isTomorrow(date)) {
    return "Tomorrow";
  }

  // Calculate days difference
  const daysDiff = differenceInDays(date, today);

  // If it's within the next 7 days (but not tomorrow)
  if (daysDiff > 0 && daysDiff < 7) {
    return `In ${daysDiff} days`;
  }

  // Check if it's next week
  const weeksDiff = differenceInCalendarWeeks(date, today, { weekStartsOn });

  if (weeksDiff === 1) {
    return "Next week";
  }

  // If it's beyond next week, return the actual date
  return format(date, fullDateFormat);
}

export const calculateDimensions = (originalWidth: number, originalHeight: number, MAX_WIDTH: number, MAX_HEIGHT: number) => {
  // Calculate scaling while maintaining aspect ratio
  const widthRatio = MAX_WIDTH / originalWidth;
  const heightRatio = MAX_HEIGHT / originalHeight;

  // Use the smaller ratio to ensure the image fits within max constraints
  const scale = Math.min(widthRatio, heightRatio);

  return {
    width: Math.round(originalWidth * scale),
    height: Math.round(originalHeight * scale),
  };
};

export function getTodayDate(iso?: boolean): string {
  const today = new Date();
  if (iso) {
    return today.toISOString();
  }

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export const capitalizeFirstLetter = (text: string) => {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

export const humanizeEnum = (value: string): string =>
  value
    .split("_") // ["NO", "SUBMISSION"]
    .map((word) => capitalizeFirstLetter(word))
    .join(" ");

export function getDateRangeLabels(startDateStr?: string, endDateStr?: string) {
  if (!startDateStr || !endDateStr) return [];

  const startDate = new Date(startDateStr);
  const endDate = new Date(endDateStr);
  const dateArray = [];

  while (startDate <= endDate) {
    const formattedDate = startDate.toISOString().split("T")[0];
    dateArray.push({ label: formattedDate, value: formattedDate });
    startDate.setDate(startDate.getDate() + 1);
  }

  return dateArray;
}

export function to24HourFormat(time: string) {
  if (!time) return "";

  const trimmed = time.trim().toUpperCase(); // e.g. "2:34 PM"
  const match = trimmed.match(/^(\d{1,2}):(\d{2})\s?(AM|PM)$/);

  if (!match) return time; // fallback if not a valid time string

  const [, hourStr, minuteStr, period] = match;

  let hours = parseInt(hourStr, 10);
  const minutes = parseInt(minuteStr, 10);

  if (period === "PM" && hours < 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export const convertTo12HourFormat = (time24: string) => {
  if (!time24) return "";

  const [hours, minutes] = time24.split(":");
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12; // Convert 0 to 12

  return `${hour12.toString().padStart(2, "0")}:${minutes} ${ampm}`;
};

export const isSameDay = (iso1: string, iso2: string) => {
  const date1 = new Date(iso1);
  const date2 = new Date(iso2);

  return (
    date1.getFullYear() === date2.getFullYear() && date1.getMonth() === date2.getMonth() && date1.getDate() === date2.getDate()
  );
};

export const formatToISOStartOfDay = (date: Date | string): string => {
  const d = new Date(date);
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString();
};

export function formatDateLabel(isoString: string): string {
  const input = new Date(isoString);
  if (isNaN(input.getTime())) {
    throw new Error(`Invalid date: ${isoString}`);
  }

  // Strip time → compare just dates
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const yesterdayStart = new Date(todayStart);
  yesterdayStart.setDate(yesterdayStart.getDate() - 1);

  const inputStart = new Date(input.getFullYear(), input.getMonth(), input.getDate());

  if (inputStart.getTime() === todayStart.getTime()) {
    return "Today";
  }

  if (inputStart.getTime() === yesterdayStart.getTime()) {
    return "Yesterday";
  }

  // Else format as “Apr 05, 2025”
  return input.toLocaleDateString(undefined, {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

export function sortTableByDaysOfTheWeek(data: TimetableResultData["days"]) {
  const sortedDays = [...data].sort((a: TimetableResultData["days"][0], b: TimetableResultData["days"][0]) => {
    const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
    return daysOfWeek.indexOf(a.day.toLowerCase()) - daysOfWeek.indexOf(b.day.toLowerCase());
  });
  return sortedDays;
}

interface IClassMatch {
  [key: string]: string;
}
export const CLASS_MATCH: IClassMatch = {
  JSS1: "JSS 1",
  JSS2: "JSS 2",
  JSS3: "JSS 3",
  SS1: "SSS 1",
  SS2: "SSS 2",
  SS3: "SSS 3",
  PRIMARY_1: "Primary 1",
  PRIMARY_2: "Primary 2",
  PRIMARY_3: "Primary 3",
  PRIMARY_4: "Primary 4",
  PRIMARY_5: "Primary 5",
  PRIMARY_6: "Primary 6",
  NURSERY_1: "Nursery 1",
  NURSERY_2: "Nursery 2",
  NURSERY_3: "Nursery 3",
  NURSERY_4: "Nursery 4",
  NURSERY_5: "Nursery 5",
  NUR1: "Nursery 1",
  NUR2: "Nursery 2",
  NUR3: "Nursery 3",
  NUR4: "Nursery 4",
  NUR5: "Nursery 5",
  KG_1: "KG 1",
  KG_2: "KG 2",
  KG_3: "KG 3",
  KINDERGARTEN_1: "KG 1",
  KINDERGARTEN_2: "KG 2",
  KINDERGARTEN_3: "KG 3",
  CRECHE: "Creche",
};

export function convertTo12Hrs(time: string) {
  return moment(time, "HH:mm").format("hh:mm A");
}

export const generateDateRange = (start: string, end: string) => {
  console.log({ start, end });
  const dates = [];
  let current = moment(start);
  const endDate = moment(end);

  // If start date is not Monday, go back to the previous Monday
  if (current.day() !== 1 && current.day() !== 0) {
    const daysToSubtract = current.day() === 0 ? 6 : current.day() - 1;
    current = current.clone().subtract(daysToSubtract, "days");
  }

  while (current.isSameOrBefore(endDate)) {
    // Only add weekdays (Monday-Friday)
    if (current.day() !== 0 && current.day() !== 6) {
      dates.push(current.clone());
    }
    current.add(1, "day");
  }

  const weeks: moment.Moment[][] = [];
  let currentWeek: moment.Moment[] = [];

  dates.forEach((date) => {
    currentWeek.push(date);
    if (date.day() === 5 || date.isSame(endDate)) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  return weeks;
};

type DayOption = { label: string; value: string };

export const weekOptions: DayOption[] = Array.from({ length: 7 }, (_, i) => {
  const day = moment().startOf("isoWeek").add(i, "days");
  return {
    label: day.format("ddd"),
    value: day.format("YYYY-MM-DD"),
  };
});

interface AttendanceCounts {
  totalStudents: number;
  totalPresent: number;
  totalAbsent: number;
  totalLate: number;
}

export function summarizeAttendance(list: TeacherAttendanceStudentSummary[]): AttendanceCounts {
  return list.reduce<AttendanceCounts>(
    (acc, { status }) => {
      acc.totalStudents++;
      switch (status) {
        case "PRESENT":
          acc.totalPresent++;
          break;
        case "ABSENT":
          acc.totalAbsent++;
          break;
        case "LATE":
          acc.totalLate++;
          break;
      }
      return acc;
    },
    {
      totalStudents: 0,
      totalPresent: 0,
      totalAbsent: 0,
      totalLate: 0,
    },
  );
}

export function getLiveUserInfo(uid?: string) {
  if (!uid) return;
  const parts = uid.split("_");
  if (parts.length < 2) return null;

  const firstName = parts[0];
  const lastName = parts[1];
  const userId = parts[2] || "";
  const userType = parts[3];
  return { userId, userType, firstName, lastName };
}

export function toCamelCase(str: string) {
  return str
    .toLowerCase()
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => (index === 0 ? word.toLowerCase() : word.toUpperCase()))
    .replace(/\s+/g, "");
}

export function getOrdinalSuffix(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function getNextTermStartDate(terms: Term[]): string {
  if (!terms || terms.length === 0) {
    return "End of Academic Session";
  }

  const currentTermIndex = terms.findIndex((term) => term.isActive);

  if (currentTermIndex === -1 || currentTermIndex === terms.length - 1) {
    return "End of Academic Session";
  }

  const nextTerm = terms[currentTermIndex + 1];

  try {
    return moment(nextTerm.startDate).format("DD,MMM YYYY");
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Invalid date format";
  }
}

export function countGrades(gradeArray: string[]): { grade: string; amount: number }[] {
  const tally: Record<string, number> = {};

  gradeArray.forEach((g) => {
    // Add Grade if it doesnt start with Grade e.g A becomes Grade A
    const normalizedGrade = g.startsWith("Grade") ? g : `Grade ${g}`;
    tally[normalizedGrade] = (tally[normalizedGrade] || 0) + 1;
  });

  return Object.entries(tally).map(([grade, count]) => ({
    grade,
    amount: count,
  }));
}

export function getDaysUntilDate(isoString?: string): string {
  if (!isoString || !moment(isoString, moment.ISO_8601, true).isValid()) {
    return "0";
  }

  const today = moment().startOf("day");
  const dueDate = moment(isoString).startOf("day");
  const daysDiff = dueDate.diff(today, "days");

  return daysDiff > 0 ? daysDiff.toString() : "0";
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + "…"; // you can use '...' if you prefer
}

export function getWeeksArray(startIso?: string, endIso?: string): { label: string; value: string }[] {
  if (!startIso || !endIso) {
    return [];
  }

  const start = new Date(startIso);
  const end = new Date(endIso);
  if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) {
    return [];
  }

  // Calculate total days difference
  const msPerDay = 1000 * 60 * 60 * 24;
  const dayDiff = (end.getTime() - start.getTime()) / msPerDay;

  const weekCount = Math.ceil(dayDiff / 7);

  return Array.from({ length: weekCount }, (_, idx) => {
    const weekNum = (idx + 1).toString();
    return {
      label: `Week ${weekNum}`,
      value: weekNum,
    };
  });
}

export function getFileTypeLabel(mimeType: string): string {
  if (!mimeType || !mimeType.includes("/")) return "";
  return mimeType.split("/")[1];
}

export function formatFileToReadableSize(bytes: number): string {
  if (bytes === 0) {
    return "0 KB";
  }

  const kb = bytes / 1024;
  if (kb < 1024) {
    // under 1 MB → show in KB
    return `${kb.toFixed(2)} KB`;
  } else {
    // 1 MB or above → show in MB
    const mb = kb / 1024;
    return `${mb.toFixed(2)} MB`;
  }
}

export function downloadFromLink(url: string) {
  if (url) {
    const link = document.createElement("a");
    link.href = url;
    link.download = "";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

  // utils/getInitials.ts
export function getInitials(name: string) {
  return name
    .split(" ")
    .map(part => part[0])
    .join("")
    .toUpperCase();
}


export function getUsersInitials(firstName: string, lastName: string) {
  const first = firstName?.[0] || "";
  const last = lastName?.[0] || "";
  return (first + last).toUpperCase();
}