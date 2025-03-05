import { clsx, type ClassValue } from "clsx";
import { deleteCookie, setCookie } from "cookies-next";
import { twMerge } from "tailwind-merge";
import { ACCESS_TOKEN_KEYWORD, EXCELMIND_USER, ORG_ID, USERTYPE_TOKEN_KEYWORD } from "./constant";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface UserData {
  [key: string]: string | undefined;
  email?: string;
}

export function userCookieSetter({
  accessToken,
  user,
  user_type,
  tenantId,
}: {
  accessToken: string;
  user?: UserData;
  user_type: string;
  tenantId: string;
}) {
  setCookie(EXCELMIND_USER, user);
  setCookie(USERTYPE_TOKEN_KEYWORD, user_type);
  setCookie(ACCESS_TOKEN_KEYWORD, accessToken);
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
  deleteCookie(EXCELMIND_USER);
  deleteCookie(USERTYPE_TOKEN_KEYWORD);
  deleteCookie(ACCESS_TOKEN_KEYWORD);
  deleteCookie(ORG_ID);
}

export function formatFileSize(size: number): string {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(2)} KB`;
  if (size < 1024 * 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  return `${(size / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}
