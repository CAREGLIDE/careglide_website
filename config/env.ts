/**
 * Environment variables, validated once at startup.
 * Read env vars only through this file. NEXT_PUBLIC_* values are inlined at build
 * time, so they must be referenced literally (process.env.NEXT_PUBLIC_X).
 */
const APP_ENVS = ["development", "staging", "production"] as const;

export type AppEnv = (typeof APP_ENVS)[number];

function required(name: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing env var ${name}. See .env.example.`);
  }
  return value;
}

const appEnv = process.env.NEXT_PUBLIC_APP_ENV ?? "development";

if (!(APP_ENVS as readonly string[]).includes(appEnv)) {
  throw new Error(`Invalid NEXT_PUBLIC_APP_ENV "${appEnv}". Use one of: ${APP_ENVS.join(", ")}.`);
}

export const env = {
  /** Public URL of the website, no trailing slash. Used for SEO and link previews. */
  siteUrl: required("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL).replace(/\/+$/, ""),
  appEnv: appEnv as AppEnv,
  isProduction: appEnv === "production",
} as const;
