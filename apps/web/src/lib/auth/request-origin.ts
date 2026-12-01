import type { NextRequest } from "next/server";

export function isTrustedRequestOrigin(
  request: NextRequest
): boolean {
  const origin = request.headers.get("origin");

  if (!origin) {
    return false;
  }

  const configuredOrigin = process.env.APP_ORIGIN?.trim();

  if (configuredOrigin) {
    try {
      const parsed = new URL(configuredOrigin);

      if (
        parsed.username ||
        parsed.password ||
        parsed.origin !== configuredOrigin
      ) {
        return false;
      }

      if (
        process.env.NODE_ENV === "production" &&
        parsed.protocol !== "https:"
      ) {
        return false;
      }

      return origin === parsed.origin;
    } catch {
      return false;
    }
  }

  if (process.env.NODE_ENV === "development") {
    return origin === request.nextUrl.origin;
  }

  return false;
}
