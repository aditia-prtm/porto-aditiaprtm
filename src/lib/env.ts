/**
 * Safe environment variable accessor and validator.
 */
export const env = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  NEXT_PUBLIC_SITE_URL:
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://aditiapratama.dev",
} as const;

