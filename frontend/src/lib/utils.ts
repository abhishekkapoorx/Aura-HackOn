import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface MockFetchOptions {
  method?: string;
  headers?: Record<string, string>;
  status?: number;
  statusText?: string;
  body?: unknown;
}
